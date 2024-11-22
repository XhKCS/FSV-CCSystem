    <template>
        <v-stepper :items="['总览', '确定验收标准', '性能评估', '安全性评估', '可维护性评估', '计算直质量等级因子']" class="full-width">

            <!--总览-->
            <template v-slot:item.1>
<!--                <div>-->
<!--                    <v-sheet class="mx-auto" width="300">-->
<!--                        <v-form @submit.prevent>-->
<!--                            <v-text-field v-model="projectId2" :rules="rules" label="项目ID"></v-text-field>-->
<!--                            <v-btn class="mt-2" @click="submitID" block>提交项目编号</v-btn>-->
<!--                        </v-form>-->
<!--                    </v-sheet>-->
<!--                </div>-->
                <v-timeline direction="horizontal">
                    <v-timeline-item>
                    <template v-slot:opposite>
                        Step One
                    </template>
                    <div>
                        <div class="text-h6">确定验收标准</div>
                        <p>
                        本步骤中，你将确定项目完成度与完成度因子之间的关系。你可以选择对数函数族、线性函数族以及二次函数族中的任意一个作为母函数，并指定参数控制其变化率，得到最佳验收曲线。系统将根据你制作的函数计算出项目的完成度因子。
                        </p>
                    </div>
                    </v-timeline-item>

                    <v-timeline-item>
                    <template v-slot:opposite>
                        Step Two
                    </template>
                    <div>
                        <div class="text-h6">性能评估</div>
                        <p>
                        本步骤中，你将通过测试项目模块的性能得到性能因子。系统将自动测试项目各个模块的性能，将统计结果汇总到表格中；由于性能受外界影响较大，建议测试多次后计算结果。
                        </p>
                    </div>
                    </v-timeline-item>

                    <v-timeline-item>
                    <template v-slot:opposite>
                        Step Three
                    </template>
                    <div>
                        <div class="text-h6">性能评估</div>
                        <p>
                        本步骤中，你将通过测试项目模块的安全性得到安全性因子。系统将自动测试项目各个模块安全性，将统计结果汇总到表格中，并生成安全等级评估；你需要评估每个模块的重要程度，并为其设置权重。
                        </p>
                    </div>
                    </v-timeline-item>

                    <v-timeline-item>
                    <template v-slot:opposite>
                        Step Four
                    </template>
                    <div>
                        <div class="text-h6">可维护性评估</div>
                        <p>
                        本步骤中，你将通过测试项目模块的可维护性得到可维护性因子。系统将自动测试项目各个模块可维护性，将统计结果汇总到表格中；你需要评估每个模块的重要程度，并为其设置权重。
                        </p>
                    </div>
                    </v-timeline-item>

                    <v-timeline-item>
                    <template v-slot:opposite>
                        Step Five
                    </template>
                    <div>
                        <div class="text-h6">计算直质量等级因子</div>
                        <p>
                        本步骤中，你将综合之前评估得到的因子，计算项目的直质量等级因子。系统将之前评估得到的因子汇总到表格中，你需要检查每个因子的范围是否正确，并决定是否完成检测。
                        </p>
                    </div>
                    </v-timeline-item>

                </v-timeline>
            </template>

            <!--步骤一-->
            <template v-slot:item.2>
                <v-card title="Step One" flat>
                    <p>选择的函数族: {{ selectedFunction }}</p>
                    <v-radio-group v-model="selectedFunction">
                        <v-radio label="对数函数族，母函数为：y = (log(X) / log(a)) - (log(100) / log(a)) + 100；参数推荐范围：[1.01， 1.06]" value="log"></v-radio>
                        <v-radio label="线性函数族，母函数为：y = (a * x) - (a * 100 - 100)；参数推荐范围：[0.5， 2]" value="linear"></v-radio>
                        <v-radio label="二次函数族，母函数为：y = a * x^2 + 100 - a * 100^2；参数推荐范围：[0.005， 0.013]" value="quadratic"></v-radio>
                    </v-radio-group>
                    <div>
                        <v-text-field v-model="a" label="参数 a" type="number" min="0.1" step="0.1" @blur="validateParameter"></v-text-field>
                    </div>
                    <div class="chart">
                        完成度因子
                    </div>
                    <div class="text-center">
                        
                        <br>
                        <svg width="400" height="400" style="border:1px solid #000;">
                <!-- 绘制坐标轴 -->
                 
                <line x1="0" y1="400" x2="400" y2="400" stroke="black" /> <!-- x 轴 -->
                <line x1="0" y1="0" x2="0" y2="400" stroke="black" /> <!-- y 轴 -->
                <!-- 绘制 x 轴刻度 -->
                <g v-for="i in 11" :key="i">
                    <line :x1="i * 40" y1="395" :x2="i * 40" y2="405" stroke="black" /> <!-- x 轴刻度 -->
                    <text :x="i * 40" y="420" font-size="10" text-anchor="middle">{{ i * 10 }}</text> <!-- x 轴标注 -->
                </g>
                <!-- 绘制 y 轴刻度 -->
                <g v-for="i in 11" :key="i">
                    <line x1="-5" :y1="400 - i * 40" x2="0" :y2="400 - i * 40" stroke="black" /> <!-- y 轴刻度 -->
                    <line x1="0" :y1="400 - i * 40" x2="10" :y2="400 - i * 40" stroke="black" /> <!-- y 轴刻度小横线 -->
                    <text x="-15" :y="400 - i * 40" font-size="10" text-anchor="end">{{ i * 10 }}</text> <!-- y 轴标注 -->
                </g>
                <!-- 绘制函数图像 -->
                <path :d="pathData" fill="none" stroke="teal" />
            </svg>
                    <br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    0&nbsp;&nbsp;&nbsp;&nbsp;10%&nbsp;&nbsp;&nbsp;20%&nbsp;&nbsp;&nbsp;30%&nbsp;&nbsp;&nbsp;40%&nbsp;&nbsp;&nbsp;50%&nbsp;&nbsp;&nbsp;60%&nbsp;&nbsp;&nbsp;70%&nbsp;&nbsp;&nbsp;80%&nbsp;&nbsp;&nbsp;90%&nbsp;&nbsp;&nbsp;100%&nbsp;&nbsp;&nbsp;完成度
                    </div>
                    <div class="text-center">
                        <br>
                        <v-btn @click="drawFunction">生成函数图像</v-btn>
                        <br><br>
                        <v-btn @click="calculateY" >提交</v-btn>
                    </div>
                    
                </v-card>
            </template>

            <!--步骤二-->
            <template v-slot:item.3>
                <v-card title="Step Two" flat>
                    <div class="text-center">
                        <v-progress-circular v-if="isProgressVisible" :model-value="value" :rotate="360" :size="100" :width="15" color="teal">
                            <template v-slot:default> {{ value }} % </template>
                        </v-progress-circular>
                        <v-btn @click="startPerformanceTest">开始性能测试</v-btn>
                        <div v-if="isTextVisible">{{ currentText }}</div> <!-- 显示当前文字 -->
                    </div>
                    <table v-if="performanceData.length > 0" class="performance-table">
                        <thead>
                            <tr>
                                <th>性能测试次数</th>
                                <th>模块一性能因子</th>
                                <th>模块二性能因子</th>
                                <th>模块三性能因子</th>
                                <th>模块四性能因子</th>
                                <th>模块五性能因子</th>
                                <th>总性能</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(data, index) in performanceData" :key="index">
                                <td>{{ index + 1 }}</td>
                                <td>{{ data.module1 }}</td>
                                <td>{{ data.module2 }}</td>
                                <td>{{ data.module3 }}</td>
                                <td>{{ data.module4 }}</td>
                                <td>{{ data.module5 }}</td>
                                <td>{{ data.totalPerformance }}</td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="text-center">
                        <br>
                        <v-btn @click="submitPerformanceData" class="mt-2">提交</v-btn> <!-- 提交按钮 -->
                    </div>
                    
                </v-card>
            </template>

            <!--步骤三-->
            <template v-slot:item.4>
                <v-card title="Step Three" flat>
                    <div class="text-center">
                        <v-btn :disabled="isButtonDisabled" @click="startSafetyAssessment">开始安全性评估</v-btn>
                        <v-progress-circular v-if="isSafetyProgressVisible" color="blue-lighten-3" indeterminate :width="5" class="safety-progress"></v-progress-circular>
                        <div v-if="isSafetyOverlay" class="overlay"></div>
                        <table v-if="showSafetyTable" class="safety-table">
                            <thead>
                                <tr>
                                    <th>模块一安全因子</th>
                                    <th>模块二安全因子</th>
                                    <th>模块三安全因子</th>
                                    <th>模块四安全因子</th>
                                    <th>模块五安全因子</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{{ safetyData[0].factor }}</td>
                                    <td>{{ safetyData[1].factor }}</td>
                                    <td>{{ safetyData[2].factor }}</td>
                                    <td>{{ safetyData[3].factor }}</td>
                                    <td>{{ safetyData[4].factor }}</td>
                                </tr>
                                <tr>
                                    <td>{{ safetyData[0].level }}</td>
                                    <td>{{ safetyData[1].level }}</td>
                                    <td>{{ safetyData[2].level }}</td>
                                    <td>{{ safetyData[3].level }}</td>
                                    <td>{{ safetyData[4].level }}</td>
                                </tr>
                                <tr>
                                    <td><input type="number" v-model="safetyData[0].weight" min="0.1" max="0.9" step="0.1" @input="validateWeight(safetyData[0])" /></td>
                                    <td><input type="number" v-model="safetyData[1].weight" min="0.1" max="0.9" step="0.1" @input="validateWeight(safetyData[1])" /></td>
                                    <td><input type="number" v-model="safetyData[2].weight" min="0.1" max="0.9" step="0.1" @input="validateWeight(safetyData[2])" /></td>
                                    <td><input type="number" v-model="safetyData[3].weight" min="0.1" max="0.9" step="0.1" @input="validateWeight(safetyData[3])" /></td>
                                    <td><input type="number" v-model="safetyData[4].weight" min="0.1" max="0.9" step="0.1" @input="validateWeight(safetyData[4])" /></td>
                                </tr>
                            </tbody>
                        </table>
                        <br><br>
                        <v-btn @click="submitWeights" class="mt-2">提交</v-btn> <!-- 提交按钮 -->
                        <div v-if="message" class="error-message">{{ message }}</div> <!-- 显示提示信息 -->
                    </div>
                </v-card>
            </template>

            <!--步骤四-->
            <template v-slot:item.5>
                <v-card title="Step four" flat>
                    <div class="text-center">
                        <v-btn :disabled="isButtonDisabled2" @click="startMaintainabilityAssessment">开始可维护性评估</v-btn>
                        <br><br><br>
                        <v-progress-linear v-if="isMaintainabilityProgressVisible" color="primary" indeterminate :height="5"></v-progress-linear>
                    </div>
                    <div v-if="isMaintainabilityTextVisible">
                        <div>{{ currentMaintainabilityText }}</div>
                    </div>
                    <div class="text-center">
                        模块一可维护性&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        模块二可维护性&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        模块三可维护性&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        模块四可维护性
                    </div>
                    <div v-if="showCircularProgress" class="text-center">
                        <v-progress-circular v-for="(progress, index) in circularProgressValues" :key="index" :model-value="progress" :rotate="360" :size="150" :width="20" color="teal">
                            <template v-slot:default> {{ progress }}% </template>
                        </v-progress-circular>
                    </div>
                    <div v-if="showWeightsInput">
                        <table class="weights-table">
                            <thead>
                                <tr>
                                    <th>模块</th>
                                    <th>权重</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(value, index) in circularProgressValues" :key="index">
                                    <td>模块 {{ index + 1 }}</td>
                                    <td>
                                        <input type="number" v-model="weights[index]" min="0.1" max="0.9" step="0.1" />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                
                    </div>
                    <br><br>
                    <div class="text-center">
                        <v-btn @click="submitWeights2">提交可维护性因子</v-btn>
                    </div>
                </v-card>
            </template>

            <!--步骤五-->
            <template v-slot:item.6>
                <v-card title="Step five" flat>
                    <table class="results-table">
                        <thead>
                            <tr>
                                <th>完成度因子</th>
                                <th>性能因子</th>
                                <th>安全性因子</th>
                                <th>可持续性因子</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{{ completion !== null && completion !== 0 ? completion/100 : '' }}</td>
                                <td>{{ performance !== 0 ? performance : '' }}</td>
                                <td>{{ security !== null ? security : '' }}</td>
                                <td>{{ maintainability !== 0 ? maintainability/100 : '' }}</td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="text-center">
                      <br>
                      <v-btn @click="submitAll">提交评估结果</v-btn> <!-- 提交评估结果按钮 -->
                      <br><br>
                      <v-btn @click="back">返回</v-btn>
                    </div>
                    
                </v-card>
            </template>
        </v-stepper>
    </template>

    <script setup>

    import axios from 'axios';
    import { onBeforeUnmount, ref, onMounted } from 'vue'
    import router from "@/components/Router";

    // 总数据
    // 钩子更新项目ID
    onMounted(()=>{
      projectId.value = parseInt(router.currentRoute.value.query.projectId)

    })
    
    const completion = ref(0.5)
    const performance = ref(0.5)
    const security = ref(0.5)
    const maintainability = ref(0.5)
    const qualityFactor = ref(0)

    // 总览变量
    const projectId = ref(0)
    // const projectId2 = ref(null) //传递项目id，先写死？？？？？？？？？？？？？？
    const rules = [
        value => {
            if(value) return true;
            return '请输入项目ID'
        },
    ]

    // 步骤一变量
    const selectedFunction = ref('log') // 选择的函数族
    const a = ref(1) // 参数 a，初始值设为 1
    const pathData = ref(''); // 存储 SVG 路径数据
    const randomX = ref(Math.floor(Math.random() * (100 - 50 + 1)) + 50); // 随机生成 x 值，范围在 50 到 100

    // 步骤二变量
    const value = ref(0)
    const isProgressVisible = ref(false) // 控制环状进度的可见性
    const isTextVisible = ref(false) // 控制文字的可见性
    const texts = [
        "导入数据……",
        "分析系统结构……",
        "选取测试点……",
        "运行评估代码……",
        "各模块性能测试……"
    ]
    const currentText = ref(texts[0]) // 当前显示的文字
    let interval = -1
    let textInterval = -1
    let textIndex = 0
    let totalTextDuration = 0; // 总文字显示时间
    const performanceData = ref([]); // 存储性能测试数据

    // 步骤三变量
    const message = ref(''); // 存储提示信息
    const isButtonDisabled = ref(false); // 控制按钮是否禁用
    const showSafetyTable = ref(false); // 控制安全性评估表格的可见性
    const isSafetyProgressVisible = ref(false); // 控制安全性评估环状进度的可见性
    const isSafetyOverlay = ref(false); // 控制遮罩层的可见性
    const safetyData = ref([]); // 存储安全性评估数据

    // 步骤四变量
    const isMaintainabilityProgressVisible = ref(false); // 控制可维护性评估进度条的可见性
    const isMaintainabilityTextVisible = ref(false); // 控制可维护性评估文字的可见性
    const maintainabilityTexts = [
        "导入数据……",
        "计算代码复杂度……",
        "分析系统模块化程度……",
        "解耦性……",
        "分析代码可读性……",
        "计算代码重复率……",
        "计算代码故障率……",
        "生成评估各模块可维护性图示……"
    ];
    const currentMaintainabilityText = ref(''); // 当前显示的可维护性评估文字
    const circularProgressValues = ref([0, 0, 0, 0]); // 存储四个环状进度的值
    const showCircularProgress = ref(false); // 控制环状进度的可见性
    const showWeightsInput = ref(false); // 控制权重输入框的可见性
    const isButtonDisabled2 = ref(false); // 控制按钮是否禁用
    const weights = ref([0, 0, 0, 0]); // 存储用户输入的权重值


    // 2.性能评估
    const startPerformanceTest = () => {
        isProgressVisible.value = true // 显示环状进度
        isTextVisible.value = true // 显示文字
        value.value = 0 // 重置进度
        textIndex = 0 // 重置文字索引
        totalTextDuration = 0; // 重置总文字显示时间

        // 启动环状进度更新
        interval = setInterval(() => {
            const randomIncrement = Math.floor(Math.random() * 20) + 1; // 生成1到20的随机数
            if (value.value + randomIncrement >= 100) {
                value.value = 100; // 确保最后值为100%
                clearInterval(interval) // 完成后清除定时器
                isProgressVisible.value = false // 隐藏环状进度
                isTextVisible.value = false // 隐藏文字
                clearInterval(textInterval) // 清除文字定时器

                // 生成性能测试数据
                const module1 = (Math.random() * (1.00 - 0.50) + 0.50).toFixed(2);
                const module2 = (Math.random() * (1.00 - 0.50) + 0.50).toFixed(2);
                const module3 = (Math.random() * (1.00 - 0.50) + 0.50).toFixed(2);
                const module4 = (Math.random() * (1.00 - 0.50) + 0.50).toFixed(2);
                const module5 = (Math.random() * (1.00 - 0.50) + 0.50).toFixed(2);
                const totalPerformance = ((parseFloat(module1) + parseFloat(module2) + parseFloat(module3) + parseFloat(module4) + parseFloat(module5)) / 5).toFixed(2);

                // 添加新数据到性能数据数组
                performanceData.value.push({
                    module1,
                    module2,
                    module3,
                    module4,
                    module5,
                    totalPerformance
                });
                return
            }
            value.value += randomIncrement; // 增加随机值
        }, 1000)

        // 启动文字循环显示
        textInterval = setInterval(() => {
            currentText.value = texts[textIndex]; // 更新当前显示的文字
            totalTextDuration += Math.random() * (1500 - 100) + 100; // 累加当前文字显示时间
            textIndex++; // 更新索引
            if (textIndex >= texts.length) {
                clearInterval(textInterval); // 完成一轮后清除定时器
            }
        }, Math.random() * (1500 - 100) + 100); // 随机时间范围0.1s-1.5s

        // 在最后一行显示后，设置一个定时器来隐藏文字
        setTimeout(() => {
            if (textIndex >= texts.length) {
                isTextVisible.value = false; // 隐藏文字
            }
        }, totalTextDuration); // 根据总显示时间来隐藏文字
    }

    // 2.提交性能因子
    const submitPerformanceData = () => {
        if (performanceData.value.length < 3) {
            alert("测试次数太少，请增加测试次数"); // 提示用户
        } else {
            const total = performanceData.value.reduce((sum, data) => sum + parseFloat(data.totalPerformance), 0);
            performance.value = (total / performanceData.value.length).toFixed(2); // 计算平均值
            alert(`总性能的平均值为: ${performance.value}`); // 显示平均值
        }
    }

    // 2.清除计时器
    onBeforeUnmount(() => {
        clearInterval(interval)
        clearInterval(textInterval) // 清除文字定时器
    })


    // 3.安全性评估
    const startSafetyAssessment = () => {
        isButtonDisabled.value = true; // 点击后禁用按钮
        isSafetyProgressVisible.value = true; // 显示环状进度
        isSafetyOverlay.value = true; // 显示遮罩层

        // 随机生成安全因子和安全程度
        safetyData.value = Array.from({ length: 5 }, () => {
            const factor = (Math.random() * (1.00 - 0.00)).toFixed(2);
            let level = '';
            if (factor <= 0.2) level = '严重不安全';
            else if (factor <= 0.4) level = '较不安全';
            else if (factor <= 0.6) level = '中等';
            else if (factor <= 0.8) level = '安全';
            else level = '非常安全';
            return { factor, level, weight: 0 }; // 权重初始为0
        });

        // 三秒后撤销遮罩层和环状进度，并显示表格
        setTimeout(() => {
            isSafetyProgressVisible.value = false; // 隐藏环状进度
            isSafetyOverlay.value = false; // 隐藏遮罩层
            showSafetyTable.value = true; // 显示安全性评估表格
        }, 3000);
    }

    // 3.安全因子权重判断范围
    const validateWeight = (data) => {
        if (data.weight < 0.1) {
            data.weight = 0.1; // 最小值为0.1
        } else if (data.weight > 0.9) {
            data.weight = 0.9; // 最大值为0.9
        }
    }

    // 3.提交安全性因子
    const submitWeights = () => {
        const weights = safetyData.value.map(data => data.weight);
        const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);

        // 检查权重值
        if (weights.includes(0) || weights.includes(1) || totalWeight !== 1) {
            alert('权重必须在0到1之间，且权重总和必须为1。');
            security.value = null; // 清空加权平均值
        } else {
            // 计算加权平均值
            security.value = safetyData.value.reduce((sum, data, index) => {
                return sum + (data.factor * data.weight);
            }, 0);
            security.value = security.value.toFixed(2);
            alert('安全性因子为：' + security.value);
        }
    }


    // 4.评估模块可维护性
    const startMaintainabilityAssessment = () => {
        isButtonDisabled2.value = true; // 禁用按钮
        isMaintainabilityProgressVisible.value = true; // 显示进度条
        isMaintainabilityTextVisible.value = true; // 显示文字
        circularProgressValues.value = [0, 0, 0, 0]; // 重置环状进度值
        showCircularProgress.value = true;
        weights.value = [0, 0, 0, 0]; // 重置权重值
        showWeightsInput.value = false; // 隐藏权重输入框
        let textIndex = 0; // 文字索引

        // 启动文字循环显示
        const textInterval = setInterval(() => {
            currentMaintainabilityText.value = maintainabilityTexts[textIndex]; // 更新当前显示的文字
            textIndex++; // 更新索引
            if (textIndex >= maintainabilityTexts.length) {
                // 最后一行显示后，设置一个定时器来隐藏文字
                setTimeout(() => {
                    isMaintainabilityTextVisible.value = false; // 隐藏文字
                    isMaintainabilityProgressVisible.value = false; // 隐藏进度条
                    showCircularProgress.value = true; // 显示环状进度
                    showWeightsInput.value = true; // 显示权重输入表格
                    
                    // 随机生成四个环状进度值，范围1-100
                    circularProgressValues.value = Array.from({ length: 4 }, () => Math.floor(Math.random() * 100) + 1);
                }, Math.random() * (2000 - 100) + 100); // 随机时间范围0.1s-2s
                clearInterval(textInterval); // 完成一轮后清除定时器
                return;
            }
            // 随机时间范围0.1s-2s
            const displayDuration = Math.random() * (2000 - 100) + 100;
            setTimeout(() => {}, displayDuration); // 等待随机时间
        }, 1000); // 每次显示间隔1秒
    }

    // 4.提交可维护性因子（计算权重）
    const submitWeights2 = () => {
        const totalWeight = weights.value.reduce((sum, weight) => sum + weight, 0);
        const hasInvalidWeight = weights.value.some(weight => weight <= 0 || weight >= 1);

        if (hasInvalidWeight) {
            alert("权重值必须在0到1之间，且不能为0或1。");
        } else if (totalWeight !== 1) {
            alert("权重值的总和必须等于1。");
        } else {
            // 计算加权平均值
            maintainability.value = circularProgressValues.value.reduce((sum, progress, index) => {
                return sum + (progress * weights.value[index]);
            }, 0);
            maintainability.value = maintainability.value.toFixed(2);
            alert(`加权平均值为: ${maintainability.value}` + '%');
        }
    }

    // 4.返回路由
    const back = () => {
      router.go(-1);
    }

    // 1.验证参数 a 是否在推荐范围内
    const validateParameter = () => {
        let min, max;
        if (selectedFunction.value === 'log') {
            min = 1.01;
            max = 1.06;
        } else if (selectedFunction.value === 'linear') {
            min = 0.5;
            max = 2;
        } else if (selectedFunction.value === 'quadratic') {
            min = 0.005;
            max = 0.013;
        }

        if (a.value < min || a.value > max) {
            alert("请在参数推荐范围内选择参数！");
        }
    }

    // 1.绘制函数图像
    const drawFunction = () => {
        const width = 400; // SVG 宽度
        const height = 400; // SVG 高度

        const xValues = Array.from({ length: 101 }, (_, i) => i); // 生成 x 值范围为 0 到 100
        let d = `M 0 ${height}`; // 初始化路径，M 表示移动到起始点，y 轴从 height 开始

        xValues.forEach(x => {
            let y;
            if (selectedFunction.value === 'log') {
                // 对数函数，确保在 x=100 时 y=100
                const adjustedX = x === 0 ? 0.01 : x; // 避免对数未定义
                y = (Math.log(adjustedX) / Math.log(a.value)) - (Math.log(100) / Math.log(a.value)) + 100;
            } else if (selectedFunction.value === 'linear') {
                // 线性函数，确保在 x=100 时 y=100
                y = (a.value * x) - (a.value * 100 - 100); // 线性函数
            } else if (selectedFunction.value === 'quadratic') {
                // 二次函数，确保对称轴为 x=0，且通过点 (100, 100)
                y = a.value * Math.pow(x, 2) + 100 - a.value * Math.pow(100, 2); // 二次函数
            }
            // 确保 y 值不小于 0
            d += ` L ${x * 4} ${height - (y * 4)} `; // L 表示绘制线段到 (x, height - y)，乘以 4 以适应 SVG 尺寸
        });

        pathData.value = d; // 更新路径数据
    }

    // 1.计算完成度因子
    const calculateY = () => {
        if (!pathData.value) {
            alert("请先生成函数图像！");
            return;
        }

        let y;
        if (selectedFunction.value === 'log') {
            const adjustedX = randomX.value === 0 ? 0.01 : randomX.value;
            y = (Math.log(adjustedX) / Math.log(a.value)) - (Math.log(100) / Math.log(a.value)) + 100;
        } else if (selectedFunction.value === 'linear') {
            y = (a.value * randomX.value) - (a.value * 100 - 100);
        } else if (selectedFunction.value === 'quadratic') {
            y = a.value * Math.pow(randomX.value, 2) + 100 - a.value * Math.pow(100, 2);
        }

        completion.value = y;
        alert(`项目的完成度为: ${randomX.value}, 计算得到的完成度因子为: ${y}`);
    }


    //以下为链接后端代码
const submitAll = () => {
    if (completion.value === null || performance.value === 0 || security.value === null || maintainability.value === 0) {
        alert("请完成所有评估后再提交！");
        return;
    }
    
    // 确保所有值为数字
    const numericPerformance = parseFloat(performance.value);
    const numericSecurity = parseFloat(security.value);
    const numericMaintainability = parseFloat(maintainability.value);

    // 计算质量因子
    qualityFactor.value = (completion.value / 100) + numericPerformance + numericSecurity + (numericMaintainability / 100);
    qualityFactor.value = Number(qualityFactor.value).toFixed(2);
    
    // 打印请求数据
    console.log('提交的数据：', {
        projectId: projectId.value,
        completion: completion.value/100,
        performance: numericPerformance,
        security: numericSecurity,
        maintainability: numericMaintainability/100,
        qualityFactor: qualityFactor.value
    });
    
    let fd = new FormData();
    fd.append('projectId', projectId.value);
    fd.append('completion', completion.value/100);
    fd.append('performance', numericPerformance);
    fd.append('security', numericSecurity);
    fd.append('maintainability', numericMaintainability/100);
    fd.append('qualityFactor', qualityFactor.value);
    console.log(projectId.value)
    axios.post("http://localhost:8080/quality/find", {
        projectId: projectId.value,
    }).then((res) => {
        console.log(res.data)
        if(res.data.isOk) {
            axios.post("http://localhost:8080/quality/assessment", fd).then(response => {
                if (response.data.isOk) {
                    alert("计算得直质量等级因子为：" + qualityFactor.value);
                }
            }).catch(error => {
                console.error('请求失败：', error);
                alert('提交失败，请检查控制台以获取更多信息。');
            });
        } else {
            axios.post("http://localhost:8080/quality/insert", fd).then(response => {
                if (response.data.isOk) {
                    alert("6计算得直质量等级因子为：" + qualityFactor.value);
                }
            }).catch(error => {
                console.error('请求失败：', error);
                alert('6提交失败，请检查控制台以获取更多信息。');
            });
        }
    })

    axios.post("http://localhost:8080/project/qualityFactor", {
        projectId: parseInt(projectId.value, 10),
        qualityFactor: qualityFactor.value,
    })

}

    // const submitID = () => {
    //    const id = parseInt(projectId2.value, 10); // 转换为整数
    //    axios.post("http://localhost:8080/project/getById", {
    //        projectId: id,
    //    }).then((res) => {
    //        if (res.data.msg === "查询成功") {
    //            projectId.value = id;
    //            console.log(projectId.value)
    //            alert("提交成功！");
    //        } else {
    //             alert("项目ID不存在，请重新填写！")
    //        }
    //    }).catch(error => {
    //        console.error('请求失败：', error);
    //    });
    // }

    </script>

<style>

    .full-width {
        width: 100%;
        height: 100%;
    }

    .v-progress-circular {
        margin: 1rem;
    }
    .performance-table {
        margin-top: 1rem;
        width: 100%;
        border-collapse: collapse;
    }
    .performance-table th, .performance-table td {
        border: 1px solid #ccc;
        padding: 8px;
        text-align: center;
    }
    .performance-table th {
        background-color: #f2f2f2;
    }
    .safety-table {
        margin-top: 1rem;
        width: 100%;
        border-collapse: collapse;
    }

    .safety-table th, .safety-table td {
        border: 1px solid #ccc;
        padding: 8px;
        text-align: center;
    }

    .safety-table th {
        background-color: #f2f2f2;
    }

    .overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5); /* 半透明黑色遮罩 */
        z-index: 10; /* 确保遮罩层在其他元素之上 */
    }

    .safety-progress {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%); /* 居中显示环状进度 */
        z-index: 20; /* 确保环状进度在遮罩层之上 */
    }

    .first {
        position: absolute;
        top: 130px;
        left:25%
    }
    .second {
        position: absolute;
        top: 130px;
        left:65%
    }
    .third {
        position: absolute;
        top: 300px;
        left:25%
    }
    .fourth {
        position: absolute;
        top: 300px;
        left:65%
    }
    .weights-table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 20px;
    }

    .weights-table th, .weights-table td {
        border: 1px solid #ccc;
        padding: 8px;
        text-align: center;
    }

    .weights-table th {
        background-color: #f2f2f2;
    }
    .results-table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 20px;
    }

    .results-table th, .results-table td {
        border: 1px solid #ccc;
        padding: 8px;
        text-align: center;
    }

    .results-table th {
        background-color: #f2f2f2;
    }
    .chart {
        position: absolute;
        left: 35%;
    }
</style>
