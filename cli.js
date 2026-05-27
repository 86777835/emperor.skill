#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const os = require("os");

const SKILL_NAME = "皇帝";
const SKILLS_DIR = path.join(os.homedir(), ".claude", "skills", SKILL_NAME);
const SRC_DIR = path.join(__dirname, "skills");

const FILES = ["SKILL.md", "roles.json", "奏折池.html.template"];

console.log(`\n👑 皇上 Skill 安装中...\n`);

if (!fs.existsSync(SKILLS_DIR)) {
  fs.mkdirSync(SKILLS_DIR, { recursive: true });
}

let installed = 0;
for (const file of FILES) {
  const src = path.join(SRC_DIR, file);
  const dest = path.join(SKILLS_DIR, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`  ✓ ${file}`);
    installed++;
  } else {
    console.log(`  ✗ ${file} (源文件缺失)`);
  }
}

console.log(
  `\n  安装完成：${installed}/${FILES.length} 个文件 → ${SKILLS_DIR}\n`
);

if (installed === FILES.length) {
  console.log(
    `  使用方式：在 Claude Code 中输入 /皇上\n`
  );
} else {
  console.log(`  ⚠ 部分文件缺失，请检查安装包完整性。\n`);
}
