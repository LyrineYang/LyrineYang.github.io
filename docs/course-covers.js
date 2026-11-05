import {posters} from './posters.js';
import {verifiedLessons} from './lessons.js';
// Original source images and actual page captures; no generated covers.
export const courseCovers = {

  "cs224n": {
    "src": "assets/courses/cs224n.png",
    "source": "https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1246/slides/cs224n-spr2024-lecture01-wordvecs1.pdf",
    "pageURL": "https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1246/",
    "author": "Christopher Manning / Stanford University",
    "alt": "CS224N 2024 年第一讲官方课件首页，标题为自然语言处理与深度学习",
    "kind": "source-image",
    "fit": "contain",
    "sourcePage": 1
  },
  "cmu-dlsys": {
    "src": "assets/courses/cmu-dlsys.png",
    "source": "https://dlsyscourse.org/slides/intro.pdf",
    "pageURL": "https://dlsyscourse.org/lectures/",
    "author": "Tianqi Chen and Tim Dettmers / Carnegie Mellon University",
    "alt": "Deep Learning Systems 官方第一讲课件首页，含课程标题与教师署名",
    "kind": "source-image",
    "fit": "contain",
    "sourcePage": 1
  },
  "mit-robotics": {
    "src": "assets/courses/mit-robotics.png",
    "source": "https://github.com/RussTedrake/underactuated/releases/download/2023-03-24/book.pdf",
    "pageURL": "https://underactuated.mit.edu/",
    "author": "Russ Tedrake / MIT",
    "alt": "Underactuated Robotics 官方教材 PDF 首页，含作者、2024 年版本信息与目录",
    "kind": "source-image",
    "fit": "contain",
    "sourcePage": 1
  }
,

  "mit-software": {
    "src": "assets/courses/mit-software.jpg",
    "source": "https://web.mit.edu/6.031/www/sp22/",
    "pageURL": "https://web.mit.edu/6.031/www/sp22/",
    "author": "MIT 6.031 course staff",
    "alt": "MIT 6.031 Software Construction Spring 2022 官方课程网页截图",
    "kind": "page-preview",
    "fit": "contain"
  },
  "mit-os": {
    "src": "assets/courses/mit-os.png",
    "source": "https://pdos.csail.mit.edu/6.1810/2025/xv6/book-riscv-rev5.pdf",
    "pageURL": "https://pdos.csail.mit.edu/6.1810/2025/general.html",
    "author": "Russ Cox, Frans Kaashoek, Robert Morris",
    "alt": "MIT 6.1810 所用 xv6 教材封面，2025 年 9 月 2 日版",
    "kind": "source-image",
    "fit": "contain",
    "sourcePage": 1
  },
  "cmu-database": {
    "src": "assets/courses/cmu-database.jpg",
    "source": "https://15445.courses.cs.cmu.edu/fall2025/images/twitter-card.jpg",
    "pageURL": "https://15445.courses.cs.cmu.edu/fall2025/",
    "author": "Carnegie Mellon Database Group / 15-445 course staff",
    "alt": "CMU 15-445/645 Database Systems Fall 2025 官方课程封面",
    "kind": "source-image",
    "fit": "contain"
  },
  "cs188": {
    "src": "assets/courses/cs188.png",
    "source": "https://inst.eecs.berkeley.edu/~cs188/archive/fa25/assets/images/logo.png",
    "pageURL": "https://inst.eecs.berkeley.edu/~cs188/archive/fa25/",
    "author": "UC Berkeley CS188 course staff",
    "alt": "CS188 Fall 2025 官网机器人课程图案",
    "kind": "source-image",
    "fit": "contain"
  },
  "mit-discrete": {
    "src": "assets/courses/mit-discrete.jpg",
    "source": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
    "pageURL": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
    "author": "MIT OpenCourseWare",
    "alt": "MIT 6.042J 官方课程页首截图",
    "kind": "page-preview",
    "fit": "contain",
    "captured": "2026-11-04"
  }
,
  "cs229": {
    "src":"assets/courses/cs229.jpg",
    "source":"https://cs229.stanford.edu/syllabus-fall2022.html",
    "pageURL":"https://cs229.stanford.edu/syllabus-fall2022.html",
    "author":"Stanford CS229",
    "alt":"CS229 2022 官方课程网页页首截图",
    "kind":"page-preview",
    "fit":"contain",
    "captured":"2026-11-03"
  },
  "linear": {
    "src": "assets/courses/linear.jpg",
    "source": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/862a5bbedf159572528b0f0766d1e611_18-06s10.jpg",
    "pageURL": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    "author": "Gail Corbett",
    "alt": "MIT 18.06 官方课程图片：费城建筑窗格构成的分块矩阵",
    "kind": "source-image",
    "fit": "cover"
  },
  "calculus": {
    "src": "assets/courses/calculus.jpg",
    "source": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/7b739fdc0a8fb0302fdbe037fbaa89a3_CHP_secant.jpg",
    "pageURL": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
    "author": "Haynes Miller、Heidi Burgiel、J.-M. Claus",
    "alt": "MIT 18.01SC 官方课程图片：用割线逼近切线的微积分交互图",
    "kind": "source-image",
    "fit": "contain"
  },
  "calculus-multi": {
    "src": "assets/courses/calculus-multi.jpg",
    "source": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/98f7f76b373d20b5c3f849016d8ff5a1_18-02scf10.jpg",
    "pageURL": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
    "author": "John B. Lewis",
    "alt": "MIT 18.02SC 官方课程图片：二元函数的方向导数示意图",
    "kind": "source-image",
    "fit": "contain"
  },
  "algorithms": {
    "src": "assets/courses/algorithms.png",
    "source": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/5a62336c0a97b276d6141b0b7f070b5b_6-006s20.png",
    "pageURL": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    "author": "MIT 6.006 课程教师（原页署名）",
    "alt": "MIT 6.006 最后一讲：Erik Demaine 在黑板前展示通过算法制作的折纸模型",
    "kind": "source-image",
    "fit": "cover"
  },
  "csapp": {
    "src": "assets/courses/csapp.jpg",
    "source": "https://csapp.cs.cmu.edu/3e/images/csapp3e-cover.jpg",
    "pageURL": "https://csapp.cs.cmu.edu/",
    "author": "Randal E. Bryant、David R. O’Hallaron（教材作者；封面设计者未标注）",
    "alt": "Computer Systems: A Programmer’s Perspective 第三版官方教材封面",
    "kind": "source-image",
    "fit": "contain"
  },
  "nand": {
    "src": "assets/courses/nand.png",
    "source": "https://static.wixstatic.com/media/44046b_68deee3a58e64efdba36a6813c4ea906~mv2.png",
    "pageURL": "https://www.nand2tetris.org/book",
    "author": "Noam Nisan、Shimon Schocken（教材作者；封面设计者未标注）",
    "alt": "Nand2Tetris 官方教材 The Elements of Computing Systems 蓝色书籍封面",
    "kind": "source-image",
    "fit": "contain",
    "license": "CC BY-NC-SA 3.0 Unported",
    "licenseURL": "https://creativecommons.org/licenses/by-nc-sa/3.0/"
  },
  "cs50ai": {
    "src": "assets/courses/cs50ai.jpg",
    "source": "https://img.youtube.com/vi/qK46ET1xk2A/maxresdefault.jpg",
    "pageURL": "https://cs50.harvard.edu/ai/",
    "author": "Harvard CS50（课程官网发布）",
    "alt": "CS50 AI 官方课程介绍视频中的 Brian Yu",
    "kind": "source-image",
    "fit": "cover",
    "license": "CC BY-NC-SA 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc-sa/4.0/"
  },
  "cs231n": {
    "src": "assets/courses/cs231n.jpg",
    "source": "https://cs231n.github.io/assets/cnn/convnet.jpeg",
    "pageURL": "https://cs231n.github.io/convolutional-networks/",
    "author": "Stanford CS231n / Andrej Karpathy（课程笔记）",
    "alt": "CS231n 卷积网络逐层处理汽车图像并输出分类分数",
    "kind": "source-image",
    "fit": "contain"
  },
  "cs61c": {
    "src": "assets/courses/cs61c.png",
    "source": "https://cs61c.org/fa26/img/chipmunk.png",
    "pageURL": "https://cs61c.org/fa26/",
    "author": "UC Berkeley CS61C 教学团队（官网发布，原绘者未署名）",
    "alt": "CS61C 官网的花栗鼠抱着标有 CS61C 的芯片",
    "kind": "source-image",
    "fit": "contain"
  },
  "hf-agents": {
    "src": "assets/courses/hf-agents.png",
    "source": "https://cdn-thumbnails.huggingface.co/social-thumbnails/learn/agents-course/unit0/introduction.png",
    "pageURL": "https://huggingface.co/learn/agents-course/en/unit0/introduction",
    "author": "Hugging Face（课程官网分享图）",
    "alt": "Hugging Face AI Agents Course 官方课程标题图",
    "kind": "source-image",
    "fit": "contain"
  },
  "fsdl": {
    "src": "assets/courses/fsdl.png",
    "source": "https://fullstackdeeplearning.com/images/positioning.png",
    "pageURL": "https://fullstackdeeplearning.com/course/2022/announcement/",
    "author": "Full Stack Deep Learning 教学团队（课程官网发布）",
    "alt": "FSDL 课程图：从理论基础、训练模型到构建机器学习应用",
    "kind": "source-image",
    "fit": "contain"
  },
  "cs61a": {
    "src": "assets/courses/cs61a.jpg",
    "source": "https://cs61a.org/fa26/",
    "pageURL": "https://cs61a.org/fa26/",
    "author": "UC Berkeley CS61A",
    "alt": "CS61A 官方课程网页页首截图",
    "kind": "page-preview",
    "fit": "contain",
    "captured": "2026-11-03"
  },
  "cs61b": {
    "src": "assets/courses/cs61b.jpg",
    "source": "https://sp21.datastructur.es/",
    "pageURL": "https://sp21.datastructur.es/",
    "author": "UC Berkeley CS61B / Josh Hug",
    "alt": "CS61B 官方课程网页页首截图",
    "kind": "page-preview",
    "fit": "contain",
    "captured": "2026-11-03"
  },
  "cs144": {
    "src": "assets/courses/cs144.jpg",
    "source": "https://cs144.github.io/",
    "pageURL": "https://cs144.github.io/",
    "author": "Stanford CS144",
    "alt": "CS144 官方课程网页页首截图",
    "kind": "page-preview",
    "fit": "contain",
    "captured": "2026-11-03"
  }
};
export function courseThumbnail(r){const video=(verifiedLessons[r.id]||r.lessons||[]).find(l=>l.video)?.video;return video&&posters[video]?{src:posters[video],fit:'cover'}:courseCovers[r.id]||null;}
