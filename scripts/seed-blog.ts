// 初始化博客文章到数据库的脚本
// 运行: npx tsx scripts/seed-blog.ts

import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { execSync } from "child_process";

function loadEnv() {
  if (process.env.COZE_SUPABASE_URL && process.env.COZE_SUPABASE_ANON_KEY) return;

  const pythonCode = `import os, sys
try:
    from coze_workload_identity import Client
    client = Client()
    env_vars = client.get_project_env_vars()
    client.close()
    for env_var in env_vars:
        print(f"{env_var.key}={env_var.value}")
except Exception as e:
    print(f"# Error: {e}", file=sys.stderr)`;

  try {
    const output = execSync(`python3 -c '${pythonCode}'`, { encoding: "utf-8", timeout: 10000 });
    for (const line of output.trim().split("\n")) {
      if (line.startsWith("#")) continue;
      const eqIndex = line.indexOf("=");
      if (eqIndex > 0) {
        const k = line.substring(0, eqIndex);
        let v = line.substring(eqIndex + 1);
        if ((v.startsWith("'") && v.endsWith("'")) || (v.startsWith('"') && v.endsWith('"'))) {
          v = v.slice(1, -1);
        }
        if (!process.env[k]) process.env[k] = v;
      }
    }
  } catch {
    // silent
  }
}

const articles = [
  {
    title: "吵架之后的黄金30分钟",
    summary: "吵架不可怕，可怕的是吵完之后的冷战。把握好这30分钟，让矛盾变成感情升温的契机。",
    content: [
      "宝子们听我一句劝！吵架之后真的别蹲那生闷气刷手机了，赶紧抓住黄金30分钟啊！过了这个点，越想越亏，本来一点小事都能脑补出八十集虐恋剧本，何必呢姐妹！",
      "很多人一吵架就躲进卧室玩手机，说什么让我冷静冷静，冷静着冷静着，感情都凉半截了。其实刚吵完架双方都心虚呢，你觉得自己话说重了，他其实也在后悔拍大腿，就等着谁先递个台阶下。",
      "那第一句话到底怎么说才不尴尬？绝对不能说我们谈谈？，那口气像下周要开部门季度总结一样，瞬间把人吓住。不如拿点吃的喝的当借口啊——比如拿个冰可乐戳戳他后背：给你买的，少喝点冰的我帮你开了，或者直接蹭到他旁边：哎，你上次给我推的那个剧在哪看啊？我找不到了。",
      "实在拉不下脸，就装成不小心碰到他手，然后皱着鼻子说哎你手怎么这么凉啊，就这么自然破功了啊！重点就是别拿对错当开场白，先给个温柔钩子，谁还跟你接着绷着啊。",
      "相信我，30分钟之内主动递台阶，根本不会丢面子，反而显得你又软又拎得清，不信今天就去试试！",
    ].join("\n\n"),
  },
  {
    title: "为什么「你说得对」是最烂的回复",
    summary: "当你满腔委屈倾诉的时候，对方一句「你说得对」瞬间让你想掀桌。为什么这五个字这么气人？",
    content: [
      "宝子你品品，吵架的时候你噼里啪啦讲了半小时，把委屈、不满、甚至翻了八百年前的旧账都说完了，对面啪扔过来一句行行行你说得对，是不是瞬间火蹭就窜到天灵盖，拳头都硬了想给他一下子？",
      "这话听着是认怂，其实全是敷衍啊！你想啊，人家掏心窝子跟你说感受，他倒好，一句话把所有话都堵回去了——本质就是我不想听你瞎bb了，赶紧结束这个话题，懒得跟你掰扯，根本就没走心接你的情绪啊！你要的是他哄你、懂你，不是他当裁判给你发你赢了的奖状啊！他觉得这句话是息事宁人，其实在你这儿就是你根本不把我的情绪当回事，不想跟我解决问题，那不越说越气才怪！",
      "其实哪有那么难嘛！真认错想解决问题，就别玩这种敷衍套路啊。比如他惹你生气了，就老老实实说宝贝刚刚我说话太冲了，你是不是特别委屈呀？我刚才没想那么多，你再跟我说说你咋想的好不好，哪怕你就是撒个娇说我知道错啦，但我就是笨嘴笨舌不会说，别生气了好不好我给你买奶茶，都比那句你说得对强一万倍啊！",
      "情侣沟通哪来那么多输赢啊，愿意接住对方的情绪，比什么都重要呀～",
    ].join("\n\n"),
  },
  {
    title: "道歉的正确打开方式",
    summary: "道歉不是认输，是一门艺术。别再只会说「对不起」了，学会这几招，让他/她心软到不行。",
    content: [
      "宝啊，咱说真的，情侣拌个嘴吵个架太正常了，别一说道歉就把头摇得像拨浪鼓！这又不是打比赛分输赢，低头道歉哪儿是认输啊，明明是我比面子更舍不得你啊！与其硬扛着冷战到半夜刷手机失眠，不如给台阶就顺势抱抱，多香啊。",
      "不过道歉这事儿，真的讲究打开方式，咱先说说千万不能踩的雷哈！最作死的就是我错了行了吧，那语气，比你骂我一顿还让人上火，不知道的还以为你受了多大委屈呢！还有那种你要这么想我也没办法，得了吧，这不叫道歉，这叫火上浇油，下一秒就能把天聊炸！",
      "我跟你说个万能公式，百试百灵的！第一步：直接认做错啥了，别玩含糊！我刚才打游戏没回你消息，让你等那么久，是我不对，这不就完事儿了？第二步：说你知道对方为啥生气，共情一下！换我我也会委屈，肯定觉得我根本没把你放心上，就这一句，对方火气先消一半！第三步：给解决方案加保证！我以后打游戏前肯定跟你说一声，现在陪你去吃你想吃的那家草莓圣代好不好。",
      "你看，就这么简单，没有那么多弯弯绕绕。感情里哪有那么多必须赢的架啊，抱一抱认个错，甜甜蜜蜜不比啥强！",
    ].join("\n\n"),
  },
];

async function seed() {
  loadEnv();

  const url = process.env.COZE_SUPABASE_URL;
  const key = process.env.COZE_SUPABASE_SERVICE_ROLE_KEY || process.env.COZE_SUPABASE_ANON_KEY;

  if (!url || !key) {
    console.error("缺少 Supabase 环境变量");
    process.exit(1);
  }

  const supabase: SupabaseClient = createClient(url, key);

  // Check if articles already exist
  const { data: existing } = await supabase.from("blog_posts").select("id").limit(1);
  if (existing && existing.length > 0) {
    console.log("文章已存在，跳过迁移");
    return;
  }

  // Insert articles
  for (const article of articles) {
    const { data, error } = await supabase.from("blog_posts").insert(article).select().single();
    if (error) {
      console.error(`插入文章失败: ${article.title}`, error);
    } else {
      console.log(`已迁移: ${article.title} (id=${data.id})`);
    }
  }

  console.log("迁移完成！");
}

seed().catch(console.error);
