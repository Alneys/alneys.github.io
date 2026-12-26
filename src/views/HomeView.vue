<script setup lang="ts">
const env = import.meta.env;
</script>

<template>
  <div id="view-home">
    <div class="title-block">
      <div class="view-title">
        <h1>Alneys - GitHub Pages</h1>
      </div>
      <div class="al-divider"></div>
      <p>At last nothing exists, you see.</p>
    </div>

    <div class="main">
      <router-link to="/cgss/unit-viewer">
        <el-card shadow="hover">偶像大师灰姑娘女孩星光舞台 组队信息</el-card>
      </router-link>
      <router-link to="/mltd/anniversary-calc">
        <el-card shadow="hover">偶像大师百万现场 周年活动计算器</el-card>
      </router-link>
      <router-link v-if="env.DEV" to="/mltd/event-parking">
        <el-card shadow="hover">偶像大师百万现场 活动控分计算器</el-card>
      </router-link>
      <router-link to="/gakuen-imas/rank-calc">
        <el-card shadow="hover">（已过时）学园偶像大师 评级计算器</el-card>
      </router-link>
      <router-link v-if="env.DEV" to="/endfield/gacha">
        <el-card shadow="hover">Endfield Gacha Info</el-card>
      </router-link>
      <router-link to="/endfield/trial-of-swordmancy">
        <el-card shadow="hover">Endfield Trial Of Swordmancy</el-card>
      </router-link>
      <router-link to="/tools">
        <el-card shadow="hover">开发者工具</el-card>
      </router-link>
      <router-link to="/dsh-plugins">
        <el-card shadow="hover">DeepSeek Harness 插件集</el-card>
      </router-link>
      <router-link to="/about">
        <el-card shadow="hover">关于</el-card>
      </router-link>
      <!-- <router-link to="/404test">
        <el-card shadow="hover">404 Page Test</el-card>
      </router-link> -->
    </div>
  </div>
</template>

<style lang="scss" scoped>
#view-home {
  > .title-block {
    margin-bottom: 32px;
    text-align: center;
  }

  > .main {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;

    a {
      text-decoration: none;
    }
  }
}

@media screen and (max-width: 991px) {
  #view-home {
    > .main {
      grid-template-columns: 1fr;
    }
  }
}
</style>
