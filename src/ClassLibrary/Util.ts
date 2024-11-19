import Axios from 'axios'
Axios.defaults.withCredentials = true

export interface User {
    userName: string,
    phoneNumber: string,
    email: string,
    password: string,
    // 1:企业管理员 or 2:评估师
    userType: number,
    //所属公司的名称
    belongCompany: string,
    createTime: string,
    imgUrl: string
}

export interface Company {
    companyName: string,
    managerName: string,
    createTime: string
}

export interface Project {
    //自增
    projectId: number,
    projectName: string,
    belongCompany: string,
    evaluatorName: string,
    functionDescription: string,
    //项目状态  1：待提交基本信息  2：功能点待评估  3：功能点评估完成，综合造价待评估  4：综合造价评估完成
    state: number,
    //未调整功能点数：整数
    ufp: number,
    //功能点数调整因子：小数
    fpAf: number,
    // 调整后功能点数：ufp * fpAf
    dfp: number,
    createTime: string,

    // 功能点评估不需要关注以下部分
    ae: number,
    personMonthRate: number,
    dnc: number,
    rsk: number,
    qualityFactor: number,
    // esdc = (ae * personMonthRate + dnc) * rsk * qualityFactor
    esdc: number
}

export interface AtomicFunction{
    //自增
    functionId?:number,
    //不能重名
    functionName:string,
    //所属项目的Id
    belongProjectId: number,
    // ILF/EIF/EI/EO/EQ
    functionType:string,
    // 低/中/高
    complexity:string,
    fp: number
}

export const FunctionType={
    ILF:"ILF",
    ELF:"ELF",
    EI:"EI",
    EO:"EO",
    EQ:"EQ"
}

export const FunctionComplexity ={
    low:"低",
    mid:"中",
    high:"高"
}


export interface FpAfDetail {
    //所属的项目的Id，与Project一对一
    belongProjectId: number,
    // 1：通用系统调整因子法（GSC） or  2：规模变更调整因子SF
    methodType: number,
    // 长度为14个字符的字符串，每个字符为'0'到'5'，分别代表GSC的14个DI取值
    gscValues: string,
    // 通用系统调整因子，后端由gscValue计算得到
    vaf: number,
    //规模变更调整因子，前端由评估师选择
    sf: number,
}

export var FpAfMethod={
    GSC:1,
    SF:2
}





// 加载用户
export const loadUser = (): Promise<User> => Axios.post("http://localhost:8080/user/load", {}, {
    withCredentials: true
}).then((res:any) => {
        if (res.data.user != null) {
            return res.data.user as User;
        } else{
            return null;
        }
    }).catch((err: any) => {
        console.log(err);
        throw err;
});

// 加载正在进行评估的单个项目
export const loadCurrentProject = (): Promise<Project> => Axios.post("http://localhost:8080/project/load", {}, {
    withCredentials: true
}).then((res:any) => {
    console.log(res.data)
    if (res.data.project != null) {
        return res.data.project as Project;
    } else{
        return null;
    }
}).catch((err: any) => {
    console.log(err);
    throw err;
});

export const listProjectsByCompany = (companyName: string): Promise<Project[]> => Axios.post("http://localhost:8080/project/listByCompany", {
    belongCompany: companyName
}, {
    withCredentials: true
}).then((res:any) => {
    if (res.data.projectList != null) {
        return res.data.projectList as Project[];
    } else{
        return null;
    }
}).catch((err: any) => {
    console.log(err);
    throw err;
});








