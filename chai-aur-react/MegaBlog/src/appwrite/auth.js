import conf from "../conf/conf.js";
import {Client, Account, ID} from 'appwrite'
export class AuthService {
    client = new Client();
    account;
    constructor() {
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
    }
    async createAccount({ email, password, name }){
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) {
                
            }

        } 
        catch (error) {
            console.log("Error in registration");
            throw error;
        }
    }
    async login({email,password}){
        try {
            return await this.account.createEmailPasswordSession({email,password});
        } catch (error) {
            console.log("Error in login");
            
            throw error;
        }
    }

    async getCurrentUser(){
        try {
            return this.account.get();
        } catch (error) {
            console.log("Error in fetching account");
            throw error;
        }
    }
    async logout(){
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Error in fetching account ",error);
            throw error;
        }
    }
}

const authService = new AuthService();
export default authService;