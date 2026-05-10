import { Client,Databases,Storage,ID, Query } from "appwrite";
import conf from "../conf/conf.js";
export class Config{
    client = new Client();
    database;
    bucket;
    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);
        this.database = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({ title, slug, content, featuredImage, status, userId }){
        try {
            return await this.database.createDocument(conf.appwriteDatabaseId,conf.appwriteCollectionId,ID.unique(),{
                title,
                content,
                featuredImage,
                slug,
                status,
                userId
            });
        } catch (error) {
            console.log("Error in creating Blog");
            throw error;
        }
    }
    async updatePost(id,{ title, content, featuredImage, status }){
        try {
            return this.database.updateDocument(conf.appwriteDatabaseId,conf.appwriteCollectionId,id,{
                title,
                content,
                featuredImage,
                status
            })
        } catch (error) {
            console.log("Error in updating document ",error.message);
            
        }
    }

    async deletePost(id){
        try {
            await this.database.deleteDocument(conf.appwriteDatabaseId,conf.appwriteCollectionId,id);
            return true;
        } catch (error) {
            console.log("Error in deleting post",error.message);
            return false;
        }
    }

    async getPost(id){
        try {
            return await this.database.getDocument(conf.appwriteDatabaseId,conf.appwriteCollectionId,id);
        } catch (error) {
            console.log("Error in getting post ",error.message);
            throw error;
        }
    }

    async getAllPosts(queries = [Query.equal("status","active")]){
        try {
            return await this.database.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries
            )
        } catch (error) {
            console.log("Error in getting all post ",error);
            throw error;
        }
    }

    async uploadFiles(file){
        try {
            return this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("Error in uploading files ",error);
            throw error;
        }
    }

    async deleteFile(id){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketId,
                id
            )
            return true;
        } catch (error) {
            console.log("Error in deleting file ", error);
            return false;
        }
    }
     
    getFilePreview(id){
        return this.bucket.getFilePreview(
            conf.appwriteBucketId,
            id
        )
    }
} 

const service = new Config()
export default service