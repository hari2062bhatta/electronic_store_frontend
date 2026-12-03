
 export interface IUser{
    fullName:string,
    email:string,
    age:number,
    contact:string
    role:string

}

export interface UserAPiResponse{
    success:boolean,
    data:IUser[]
}
export interface SingleUserApiResponse{
    success:boolean,
    data:IUser
}