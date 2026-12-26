<script setup lang="ts">
const plugins = [
  {
    name: 'dsh-plan-button',
    desc: '一键进入计划模式：在对话输入框工具行中，「完全权限」权限选择器右侧添加一个紧凑的「计划」按钮，点击即执行 host 的 /plan 命令。',
    url: 'https://github.com/Alneys/dsh-plan-button',
  },
  {
    name: 'dsh-effort-slider',
    desc: '独立的推理等级滑块选择器：在对话输入框工具行中，模型选择器右侧添加一个触发器与滑块面板，不替换原生模型选择器；拖动调整后提交当前模型的 reasoningEffort。',
    url: 'https://github.com/Alneys/dsh-effort-slider',
  },
  {
    name: 'dsh-web-fetch-tls-bypass',
    desc: '按域名跳过 web_fetch 的 TLS 证书校验——仅限你列出的域名，且只作用于 Harness 宿主进程内部。web_fetch 默认会对每个 HTTPS 请求校验证书；该插件通常用于反向代理，例如经自行部署的 TLS 拦截代理或内网穿透工具访问站点。',
    url: 'https://github.com/Alneys/dsh-web-fetch-tls-bypass',
  },
  {
    name: 'dsh-compaction-tuner',
    desc: '自定义压缩触发点：为所有 Agent 预设内的 dsh-compaction-basic 实例注入压缩预算，使触发点由配置的比例决定，而非 dsh 默认的 65536 token 余量——后者与窗口大小无关，在小上下文窗口上会把压力预算压塌，使压缩整体失效。',
    url: 'https://github.com/Alneys/dsh-compaction-tuner',
  },
  {
    name: 'dsh-preset-code-lite',
    desc: '轻量编码预设合集：code-lite（文件编辑/检索 + shell + 后台任务 + 压缩 + plan-mode + web_fetch）；code-sub 在同一工具集基础上增加子代理委派（spawn/fork）。',
    url: 'https://github.com/Alneys/dsh-preset-code-lite',
  },
];
</script>

<template>
  <div id="view-dsh-plugins">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>DeepSeek Harness 插件集</el-breadcrumb-item>
    </el-breadcrumb>
    <div class="al-divider"></div>
    <div class="main">
      <a v-for="p in plugins" :key="p.name" :href="p.url" target="_blank" rel="noopener">
        <el-card shadow="hover">
          <div class="plugin-name">{{ p.name }}</div>
          <div class="plugin-desc">{{ p.desc }}</div>
        </el-card>
      </a>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#view-dsh-plugins {
  .el-breadcrumb {
    margin-top: 0.5em;
  }

  > .main {
    display: flex;
    flex-direction: column;
    gap: 16px;

    a {
      text-decoration: none;
    }

    .plugin-name {
      font-weight: 600;
    }

    .plugin-desc {
      margin-top: 4px;
      color: var(--el-text-color-secondary);
    }
  }
}
</style>
