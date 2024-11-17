export interface AtomicFunction{
    functionId:number //自增
    functionName:string //不能重名
    functionType:string // ILF/EIF/EI/EO/EQ
    complexity:string // 低/中/高
    fp:string
}
export const FunctionType={
    ILF:"ILF",
    ELF:"ELF",
    EI:"EI",
    EO:"EO",
    EQ:"EQ"
}