// Boost make.fun's newest posts on X
// Bounty: https://make.fun/bounty/boost-x-daily-20261225-2000
export interface BoostPost { n: number; code: string; postUrl: string; poolUrl: string; }
export const bountyUrl = "https://make.fun/bounty/boost-x-daily-20261225-2000";
export const posts: BoostPost[] = [
  { n: 0, code: "makefun-oakleaf-heather-radish", postUrl: "https://x.com/i/status/2136847780408860963", poolUrl: "https://x.com/makefunai/status/2135383758165700942" },
  { n: 1, code: "makefun-wardrobe-topaz-planet", postUrl: "https://x.com/i/status/2136847832346980400", poolUrl: "https://x.com/makefunai/status/2135384093546119391" },
  { n: 2, code: "makefun-hickory-rhododendron-custard", postUrl: "https://x.com/i/status/2136847936508285209", poolUrl: "https://x.com/makefunai/status/2135286657523802336" },
  { n: 3, code: "makefun-hemlock-cradle-belfry", postUrl: "https://x.com/i/status/2136848028342558757", poolUrl: "https://x.com/makefunai/status/2135286977302040956" },
];
console.log(bountyUrl);
for (const p of posts) console.log(p.n, p.code, p.postUrl, "->", p.poolUrl);
