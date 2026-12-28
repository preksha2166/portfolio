/**
 * Live data for the "Activity" and "Writing" sections.
 * Each function is cached for a few hours (Next.js `use cache`), so the deployed site
 * refreshes itself without you touching anything. If a service is down, the snapshot
 * in content/snapshot.ts is used instead so the UI never breaks.
 */
import { cacheLife } from "next/cache";
import { profile } from "@/content/profile";
import {
  contributionsSnapshot,
  githubSnapshot,
  leetcodeSnapshot,
  mediumSnapshot,
} from "@/content/snapshot";

export type LeetCodeStats = typeof leetcodeSnapshot & { live: boolean };
export type GitHubStats = { publicRepos: number; followers: number; contributionsLastYear: number; languages: Record<string, number>; live: boolean };
export type ContributionDay = [string, number, number];
export type MediumPost = (typeof mediumSnapshot)[number];

const UA = "Mozilla/5.0 (compatible; portfolio-site/1.0)";

async function withTimeout(input: string, init: RequestInit = {}, ms = 8000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(input, { ...init, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

export async function getLeetCode(): Promise<LeetCodeStats> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await withTimeout("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com", "User-Agent": UA },
      body: JSON.stringify({
        query: `query($u:String!){
          matchedUser(username:$u){
            profile{ranking}
            submitStatsGlobal{acSubmissionNum{difficulty count}}
            userCalendar{streak totalActiveDays}
          }
          allQuestionsCount{difficulty count}
        }`,
        variables: { u: profile.leetcodeUser },
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
    const json = await res.json();
    const u = json?.data?.matchedUser;
    if (!u) throw new Error("no user");
    const ac = Object.fromEntries(
      (u.submitStatsGlobal.acSubmissionNum as { difficulty: string; count: number }[]).map((d) => [d.difficulty, d.count]),
    );
    const all = Object.fromEntries(
      (json.data.allQuestionsCount as { difficulty: string; count: number }[]).map((d) => [d.difficulty, d.count]),
    );
    return {
      solved: ac.All ?? 0,
      easy: ac.Easy ?? 0,
      medium: ac.Medium ?? 0,
      hard: ac.Hard ?? 0,
      totalEasy: all.Easy ?? leetcodeSnapshot.totalEasy,
      totalMedium: all.Medium ?? leetcodeSnapshot.totalMedium,
      totalHard: all.Hard ?? leetcodeSnapshot.totalHard,
      ranking: u.profile?.ranking ?? 0,
      activeDays: u.userCalendar?.totalActiveDays ?? 0,
      streak: u.userCalendar?.streak ?? 0,
      live: true,
    };
  } catch {
    return { ...leetcodeSnapshot, live: false };
  }
}

export async function getGitHub(): Promise<GitHubStats> {
  "use cache";
  cacheLife("hours");
  const headers: Record<string, string> = { "User-Agent": UA, Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const [userRes, reposRes, contrib] = await Promise.all([
      withTimeout(`https://api.github.com/users/${profile.githubUser}`, { headers }),
      withTimeout(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100`, { headers }),
      getContributions(),
    ]);
    if (!userRes.ok || !reposRes.ok) throw new Error("github");
    const user = await userRes.json();
    const repos = (await reposRes.json()) as { language: string | null }[];
    const languages: Record<string, number> = {};
    for (const r of repos) if (r.language) languages[r.language] = (languages[r.language] ?? 0) + 1;
    const total = contrib.reduce((s, d) => s + d[1], 0);
    return {
      publicRepos: user.public_repos ?? githubSnapshot.publicRepos,
      followers: user.followers ?? githubSnapshot.followers,
      contributionsLastYear: total || githubSnapshot.contributionsLastYear,
      languages,
      live: true,
    };
  } catch {
    return { ...githubSnapshot, live: false };
  }
}

export async function getContributions(): Promise<ContributionDay[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await withTimeout(
      `https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`,
      { headers: { "User-Agent": UA } },
    );
    if (!res.ok) throw new Error(String(res.status));
    const json = (await res.json()) as { contributions: { date: string; count: number; level: number }[] };
    const days = json.contributions.map((d) => [d.date, d.count, d.level] as ContributionDay);
    if (days.length < 300) throw new Error("short");
    return days;
  } catch {
    return contributionsSnapshot;
  }
}

function decode(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

/** Medium sometimes drops a title's opening quote; put it back so titles read correctly. */
function fixQuotes(t: string) {
  return /^[^“]*”/.test(t) ? `“${t}` : t;
}

export async function getMedium(): Promise<{ posts: MediumPost[]; live: boolean }> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await withTimeout(`https://medium.com/feed/@${profile.mediumUser}`, {
      headers: { "User-Agent": UA, Accept: "application/rss+xml, application/xml" },
    });
    if (!res.ok) throw new Error(String(res.status));
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
    const pick = (s: string, re: RegExp) => (s.match(re)?.[1] ?? "").trim();
    const posts: MediumPost[] = items.map((it) => {
      const content = pick(it, /<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/);
      const text = decode(content.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
      const words = text.split(" ").length;
      const pub = pick(it, /<pubDate>([\s\S]*?)<\/pubDate>/);
      return {
        title: fixQuotes(decode(pick(it, /<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/))),
        link: pick(it, /<link>([\s\S]*?)<\/link>/).split("?")[0],
        date: new Date(pub).toISOString().slice(0, 10),
        tags: [...it.matchAll(/<category><!\[CDATA\[([\s\S]*?)\]\]><\/category>/g)].map((c) => c[1]).slice(0, 3),
        thumbnail: content.match(/<img[^>]+src="([^"]+)"/)?.[1] ?? "",
        readMinutes: Math.max(1, Math.round(words / 230)),
        excerpt: text.slice(0, 220),
      };
    });
    if (!posts.length) throw new Error("empty");
    return { posts, live: true };
  } catch {
    return { posts: mediumSnapshot, live: false };
  }
}
