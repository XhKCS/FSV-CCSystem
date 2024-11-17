export interface AtomicFunction{
    functionId:number
    belongCompanyId:number
    functionName:string
    functionType:string
    complexity:string
    fp:number
}

export const FunctionType={
    ILF:"ILF",
    ELF:"ELF",
    EI:"EI",
    EO:"EO",
    EQ:"EQ"
}

