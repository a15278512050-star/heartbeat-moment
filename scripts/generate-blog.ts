import { LLMClient, Config } from "coze-coding-dev-sdk";
import * as fs from "fs";

async function generateArticles() {
  const config = new Config();
  const client = new LLMClient(config);

  const topics = [
    {
      slug: "golden-30-minutes-after-fight",
      title: "吵架之后的黄金30分钟",
      summary: "吵架不可怕，可怕的是吵完之后的冷战。把握好这30分钟，让矛盾变成感情升温的契机。",
      prompt:
        "请写一篇关于情侣吵架后如何和好的短文，标题是《吵架之后的黄金30分钟》。要求：风格轻松幽默，像闺蜜聊天一样，适当用emoji，300-500字。内容要点：吵架后30分钟内是最佳和好时机，不要冷战，怎么破冰，怎么开口说第一句话。直接输出文章正文，不要输出标题。",
    },
    {
      slug: "worst-reply-you-are-right",
      title: '为什么「你说得对」是最烂的回复',
      summary:
        "当你满腔委屈倾诉的时候，对方一句「你说得对」瞬间让你想掀桌。为什么这五个字这么气人？",
      prompt:
        '请写一篇关于情侣沟通误区的短文，标题是《为什么「你说得对」是最烂的回复》。要求：风格轻松幽默，像闺蜜聊天一样，适当用emoji，300-500字。内容要点：为什么敷衍地说「你说得对」反而更气人，这背后的心理，应该怎么回应才真诚。直接输出文章正文，不要输出标题。',
    },
    {
      slug: "how-to-apologize",
      title: "道歉的正确打开方式",
      summary:
        "道歉不是认输，是一门艺术。别再只会说「对不起」了，学会这几招，让他/她心软到不行。",
      prompt:
        "请写一篇关于情侣道歉技巧的短文，标题是《道歉的正确打开方式》。要求：风格轻松幽默，像闺蜜聊天一样，适当用emoji，300-500字。内容要点：道歉不是认输，好的道歉长什么样，常见的错误道歉方式，道歉公式。直接输出文章正文，不要输出标题。",
    },
  ];

  const articles: Array<{
    slug: string;
    title: string;
    summary: string;
    content: string;
  }> = [];

  for (const topic of topics) {
    const messages = [
      {
        role: "user" as const,
        content: topic.prompt,
      },
    ];

    const response = await client.invoke(messages, {
      model: "doubao-seed-2-0-lite-260215",
      temperature: 0.9,
    });

    articles.push({
      slug: topic.slug,
      title: topic.title,
      summary: topic.summary,
      content: response.content,
    });

    console.log(`✅ Generated: ${topic.title}`);
  }

  fs.writeFileSync(
    "/workspace/projects/src/lib/blog-data.ts",
    `// Auto-generated blog data\n\nexport interface BlogArticle {\n  slug: string;\n  title: string;\n  summary: string;\n  content: string;\n  coverEmoji: string;\n}\n\nexport const blogArticles: BlogArticle[] = ${JSON.stringify(
      articles.map((a, i) => ({
        ...a,
        coverEmoji: ["💔→❤️", "😤💬", "🙏✨"][i],
      })),
      null,
      2
    )};\n`
  );

  console.log("\n✅ Blog data saved to src/lib/blog-data.ts");
}

generateArticles().catch(console.error);
