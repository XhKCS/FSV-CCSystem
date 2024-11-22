<template>
  <el-container class="cost-system-container">
    <el-header class="system-header">
      <div class="header-content">
        <h1>成本评估系统</h1>
        <div class="header-subtitle">智能 · 高效 · 精准</div>
      </div>
    </el-header>
    <el-main class="system-main">
      <el-card class="form-card">
        <div class="card-title">项目信息</div>

        <el-form
            :model="form"
            :rules="rules"
            ref="formRef"
            label-width="160px"
            @submit.native.prevent="submitForm"
            class="evaluation-form"
        >
          <el-form-item label="项目名称" prop="projectName">
            <el-input
                v-model="form.projectName"
                placeholder="请输入项目名称"
                class="custom-input"
            >
              <template #prefix>
                <el-icon><Document /></el-icon>
              </template>
            </el-input>
          </el-form-item>

          <el-form-item label="开发城市" prop="city">
            <div class="city-wheel-container">
              <div class="wheel-wrapper">
                <svg
                    :width="wheelSize"
                    :height="wheelSize"
                    @mousedown="handleStartRotation"
                    @mousemove="handleRotation"
                    @mouseup="handleEndRotation"
                    @mouseleave="handleEndRotation"
                    class="city-wheel"
                >
                  <defs>
                    <linearGradient id="wheelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style="stop-color:#409eff;stop-opacity:0.1" />
                      <stop offset="100%" style="stop-color:#409eff;stop-opacity:0.05" />
                    </linearGradient>
                  </defs>
                  <g :transform="`translate(${wheelSize/2}, ${wheelSize/2})`">
                    <circle
                        :r="wheelSize/2 - 2"
                        fill="url(#wheelGradient)"
                        stroke="#e4e7ed"
                        stroke-width="2"
                        class="wheel-background"
                    />
                    <g :transform="`rotate(${currentRotation})`">
                      <g v-for="(city, index) in cities" :key="city">
                        <path
                            :d="getSlicePath(index)"
                            :fill="form.city === city ? '#409eff' : '#fff'"
                            :class="['city-slice', { 'selected': form.city === city }]"
                            @click="selectCity(city)"
                        />
                        <text
                            :transform="getTextTransform(index)"
                            :class="['city-text', { 'selected': form.city === city }]"
                        >
                          {{ city }}
                        </text>
                      </g>
                    </g>
                    <circle r="24" fill="#409eff" class="center-point" />
                    <circle r="20" fill="#fff" class="inner-center" />
                    <path
                        d="M-8 -4 L8 -4 L0 8 Z"
                        fill="#409eff"
                        class="center-arrow"
                    />
                  </g>
                </svg>
              </div>
              <div class="selected-city">
                <el-tag v-if="form.city" type="primary" effect="light" class="city-tag">
                  {{ form.city }}
                </el-tag>
                <span v-else class="no-city">请选择城市</span>
              </div>
            </div>
          </el-form-item>

          <el-form-item label="直接非人力成本明细" prop="nonLaborCosts">
            <div class="non-labor-costs-container">
              <div class="cost-grid">
                <div
                    v-for="(item, key) in costItems"
                    :key="key"
                    class="cost-card"
                >
                  <div class="cost-card-header">
                    <i :class="item.icon" class="cost-icon"></i>
                    <label>{{ item.label }}</label>
                  </div>
                  <div class="cost-card-body">
                    <el-input-number
                        v-model="form.nonLaborCosts[key]"
                        :min="0"
                        :precision="2"
                        :step="0.1"
                        :placeholder="item.placeholder"
                        class="cost-input"
                    >
                      <template #append>
                        <span class="unit-tag">万元</span>
                      </template>
                    </el-input-number>
                  </div>
                </div>
              </div>

              <div class="total-cost-summary">
                <el-alert
                    title="直接非人力成本总计"
                    :value="totalNonLaborCost"
                    type="info"
                    show-icon
                    :description="`${totalNonLaborCost} 万元`"
                    @close="handleTotalCostClose"
                >
                  <template #icon>
                    <el-icon><Wallet /></el-icon>
                  </template>
                </el-alert>
              </div>
            </div>
          </el-form-item>

          <el-form-item class="submit-item">
            <el-button
                type="primary"
                @click="submitForm"
                class="submit-button"
                :loading="loading"
            >
              {{ loading ? '评估中...' : '开始评估' }}
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <transition name="fade">
        <el-card v-if="result" class="result-card">
          <div class="result-header">评估结果</div>
          <div class="result">
            <div class="result-circle">
              <span class="result-value">{{ result }}</span>
              <span class="result-unit">万元</span>
            </div>
            <div class="result-description">
              预计项目总成本
            </div>
          </div>
          <el-button type="primary" plain @click="goBack" style="margin: 10px auto;">返回</el-button>
        </el-card>
      </transition>
    </el-main>
  </el-container>
</template>

<script>
import {ref, computed, onMounted} from "vue";
import axios from "axios";
import { ElMessage } from "element-plus";
import { Document, Wallet } from '@element-plus/icons-vue';
import router from "@/components/Router";


export default {
  components: {
    Document,
    Wallet
  },

  setup() {
    const formRef = ref(null);
    const form = ref({
      projectName: "",
      city: "",
      nonLaborCosts: {
        hardwareCost: null,
        softwareCost: null,
        networkServerCost: null,
        officeAndSupportCost: null,
        otherCost: null
      }
    });

    onMounted(()=>{
    form.value.projectName = router.currentRoute.value.query.projectName

    })

    const cities = ref([
      "北京", "重庆", "上海", "天津", "长春", "成都", "大连", "广州",
      "哈尔滨", "杭州", "济南", "南京", "宁波", "青岛", "沈阳", "深圳",
      "武汉", "厦门", "西安", "长沙", "合肥", "昆明", "石家庄", "苏州",
      "太原", "其它"
    ]);

    const result = ref(null);
    const wheelSize = ref(400);
    const currentRotation = ref(0);
    const isDragging = ref(false);
    const startAngle = ref(0);
    const rotationStart = ref(0);
    const loading = ref(false);

    const totalNonLaborCost = computed(() => {
      const costs = form.value.nonLaborCosts;
      const total = Object.values(costs).reduce((sum, cost) => sum + (cost || 0), 0);
      return total.toFixed(2);
    });
    const costItems = ref({
      hardwareCost: {
        label: '硬件成本',
        icon: 'el-icon-monitor',
        placeholder: '输入硬件成本'
      },
      softwareCost: {
        label: '软件成本',
        icon: 'el-icon-cpu',
        placeholder: '输入软件成本'
      },
      networkServerCost: {
        label: '网络与服务器成本',
        icon: 'el-icon-connection',
        placeholder: '输入网络服务器成本'
      },
      officeAndSupportCost: {
        label: '办公与其他成本',
        icon: 'el-icon-office-building',
        placeholder: '输入办公支持成本'
      },
      otherCost: {
        label: '其他成本',
        icon: 'el-icon-more',
        placeholder: '输入其他成本'
      }
    });

    const handleTotalCostClose = () => {
      console.log('总成本提示已关闭');
    };
    const rules = ref({
      projectName: [
        { required: true, message: "项目名称不能为空", trigger: "blur" },
        { min: 2, max: 50, message: "项目名称长度应在2到50个字符之间", trigger: "blur" }
      ],
      city: [
        { required: true, message: "请选择开发城市", trigger: "change" },
      ],
      nonLaborCosts: [
        {
          validator: (rule, value, callback) => {
            const costs = value;
            const totalCost = Object.values(costs).reduce((sum, cost) => sum + (cost || 0), 0);
            if (totalCost < 0) {
              callback(new Error('总非人力成本不能为负数'));
            } else {
              callback();
            }
          },
          trigger: ['blur', 'change']
        }
      ]
    });

    const sliceAngle = computed(() => 360 / cities.value.length);

    const polarToCartesian = (radius, angle) => {
      const angleInRadians = (angle - 90) * Math.PI / 180.0;
      return {
        x: radius * Math.cos(angleInRadians),
        y: radius * Math.sin(angleInRadians)
      };
    };

    const getSlicePath = (index) => {
      const radius = wheelSize.value / 2 - 2;
      const startAngle = index * sliceAngle.value;
      const endAngle = (index + 1) * sliceAngle.value;

      const start = polarToCartesian(radius, startAngle);
      const end = polarToCartesian(radius, endAngle);

      const largeArcFlag = sliceAngle.value > 180 ? 1 : 0;

      return `
        M 0 0
        L ${start.x} ${start.y}
        A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}
        Z
      `;
    };

    const getTextTransform = (index) => {
      const radius = (wheelSize.value / 2 - 2) * 0.65;
      const angle = index * sliceAngle.value + sliceAngle.value / 2;
      const position = polarToCartesian(radius, angle);
      return `translate(${position.x}, ${position.y}) rotate(${angle + 90})`;
    };

    const selectCity = (city) => {
      form.value.city = city;
    };

    const handleStartRotation = (event) => {
      isDragging.value = true;
      const rect = event.target.getBoundingClientRect();
      const centerX = rect.left + wheelSize.value / 2;
      const centerY = rect.top + wheelSize.value / 2;
      startAngle.value = Math.atan2(
          event.clientY - centerY,
          event.clientX - centerX
      ) * 180 / Math.PI;
      rotationStart.value = currentRotation.value;
    };

    const handleRotation = (event) => {
      if (!isDragging.value) return;

      const rect = event.target.getBoundingClientRect();
      const centerX = rect.left + wheelSize.value / 2;
      const centerY = rect.top + wheelSize.value / 2;

      const angle = Math.atan2(
          event.clientY - centerY,
          event.clientX - centerX
      ) * 180 / Math.PI;

      const rotation = angle - startAngle.value;
      currentRotation.value = (rotationStart.value + rotation + 360) % 360;
    };

    const handleEndRotation = () => {
      isDragging.value = false;
    };

    const submitForm = async () => {
      if (!formRef.value) return;

      try {
        await formRef.value.validate();
        loading.value = true;

        // 准备要发送到后端的数据
        const submissionData = {
          ...form.value,
          dnc: parseFloat(totalNonLaborCost.value)  // 将非人力成本总计发送到后端
        };

        const response = await axios.post("http://localhost:8080/cost/evaluate", submissionData);
        result.value = parseFloat(response.data.esdc).toFixed(3);
        ElMessage({
          type: 'success',
          message: '评估完成！',
          duration: 2000
        });
      } catch (error) {
        if (error.response && error.response.status === 400) {
          const errorMessage = error.response.data.message || "请求出错：项目不存在";
          ElMessage({
            type: 'error',
            message: errorMessage,
            duration: 3000
          });
        } else if (!error.response) {
          // 表单验证错误
          return;
        } else {
          ElMessage({
            type: 'error',
            message: "系统出错，请稍后再试！",
            duration: 3000
          });
          console.error("评估失败", error);
        }
      } finally {
        loading.value = false;
      }
    };

    const goBack = () => {
      router.push({path: "/mainFrame/assessProjectManagement2"})
    }

    return {
      formRef,
      form,
      cities,
      result,
      rules,
      wheelSize,
      currentRotation,
      getSlicePath,
      getTextTransform,
      selectCity,
      handleStartRotation,
      handleRotation,
      handleEndRotation,
      submitForm,
      loading,
      totalNonLaborCost,
      costItems,
      handleTotalCostClose,
      goBack
    };
  },
};
</script>

<style>
.cost-system-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
}

.system-header {
  background: linear-gradient(90deg, #409eff 0%, #36a3f7 100%);
  color: white;
  padding: 20px 0;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.system-header h1 {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: 2px;
}

.header-subtitle {
  margin-top: 8px;
  font-size: 16px;
  opacity: 0.9;
  letter-spacing: 4px;
}

.system-main {
  padding: 40px 20px;
  max-width: 900px;
  margin: 0 auto;
}

.form-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
  margin-bottom: 30px;
  border: none;
}

.card-title {
  font-size: 20px;
  color: #303133;
  font-weight: 600;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 1px solid #ebeef5;
}

.evaluation-form {
  padding: 20px 40px;
}

.city-wheel-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.wheel-wrapper {
  position: relative;
  padding: 20px;
}

.city-wheel {
  cursor: pointer;
  user-select: none;
  transition: transform 0.3s ease;
}

.city-wheel:hover {
  transform: scale(1.02);
}

.wheel-background {
  transition: all 0.3s ease;
}

.city-slice {
  transition: all 0.3s ease;
  stroke: #e4e7ed;
  stroke-width: 1;
}

.city-slice:hover {
  fill: #ecf5ff !important;
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
}

.city-slice.selected {
  filter: drop-shadow(0 4px 12px rgba(64, 158, 255, 0.3));
}

.city-text {
  font-size: 13px;
  fill: #606266;
  font-weight: 500;
  pointer-events: none;
  transition: all 0.3s ease;
}

.city-text.selected {
  fill: white;
  font-weight: 600;
}

.center-point {
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
}

.selected-city {
  margin-top: 16px;
  text-align: center;
}

.city-tag {
  font-size: 16px;
  padding: 8px 20px;
  border-radius: 20px;
}

.no-city {
  color: #909399;
  font-size: 16px;
}


.custom-input {
  width: 100%;
}



.submit-item {
  margin: 40px 0 20px;
  text-align: center;
}

.submit-button {
  padding: 12px 48px;
  font-size: 16px;
  border-radius: 8px;
  transition: all 0.3s;
  font-weight: 500;
}

.submit-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(64, 158, 255, 0.3);
}

.result-card {
  background: linear-gradient(135deg, #ecf5ff 0%, #e6f1fc 100%);
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(64, 158, 255, 0.1);
  border: none;
  overflow: hidden;
}

.result-header {
  font-size: 18px;
  color: #409eff;
  font-weight: 600;
  text-align: center;
  margin-bottom: 20px;
}

.result {
  padding: 30px;
  text-align: center;
}

.result-circle {
  background: white;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0 auto 20px;
  box-shadow: 0 8px 24px rgba(64, 158, 255, 0.15);
}

.result-value {
  color: #409eff;
  font-size: 36px;
  font-weight: bold;
  line-height: 1.2;
}

.result-unit {
  color: #909399;
  font-size: 16px;
  margin-top: 4px;
}

.result-description {
  color: #606266;
  font-size: 16px;
}


:deep(.el-form-item__label) {
  font-weight: 500;
  color: #303133;
}

:deep(.el-input__inner) {
  border-radius: 8px;
  padding-left: 40px;
}

:deep(.el-input__prefix) {
  left: 12px;
  color: #909399;
}

:deep(.el-input-number .el-input__inner) {
  text-align: left;
  padding-left: 16px;
}

:deep(.el-button--primary) {
  background: linear-gradient(90deg, #409eff 0%, #36a3f7 100%);
  border: none;
}

:deep(.el-card__body) {
  padding: 30px;
}


.cost-item label {
  width: 150px;
  color: #606266;
  text-align: right;
  margin-right: 12px;
  font-size: 14px;
}

.non-labor-costs-container {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.cost-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.cost-card {
  background-color: white;
  border-radius: 8px;
  padding: 15px;
  transition: all 0.3s ease;
  border: 1px solid #e4e7ed;
}

.cost-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}

.cost-card-header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.cost-icon {
  margin-right: 10px;
  font-size: 24px;
  color: #409eff;
}

.cost-card-body .cost-input {
  width: 100%;
}

.unit-tag {
  color: #909399;
}

.total-cost-summary {
  margin-top: 20px;
}
.cost-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  justify-content: center;
  align-items: center;
}

.city-text {
  font-size: 12px;
  text-anchor: middle;
}

.evaluation-form .el-form-item {
  margin-bottom: 25px;
}


.wheel-wrapper text {
  text-anchor: middle;
  dominant-baseline: middle;
}

</style>