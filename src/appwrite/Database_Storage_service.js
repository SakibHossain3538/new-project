import config from "../config/Config.js";
import { Client,Databases,ID,Query,Storage } from "appwrite";
export class Service{
   client= new Client();
   bucket;
   databases;

   constructor(){
    this.client
    .setEndpoint(config.appwriteUrl)
    .setProject(config.appwriteProjectId)
    this.databases=new Databases(this.client)
    this.bucket=new Storage(this.client);
   }
    
   async creatPost({title,slug,content,featuredImage,status,userId}){
    try {
        return await this.databases.createDocument(
            config.appwriteDatabaseId,
            config.appwriteCollectionId,
            slug,
            {
                title,content,featuredImage,status,userId
            }
        )
    } catch (error) {
         console.log("Appwrite service :: creatPost error",error);
    }
   }
   async updaatePost(slug,{title,content,featuredImage,status}){
           try {
            return await this.databases.updateDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug,
                {
                    title,content,featuredImage,status
                }
            )
           } catch (error) {
                   console.log("Appwrite service :: creatPost error",error);
           }
   }
   async deletePost({slug}){
                try {
                    return await this.databases.deleteDocument(
                        config.appwriteDatabaseId,
                        config.appwriteCollectionId,
                        slug
                    );
                    return true;
                } catch (error) {
                     console.log("Appwrite service :: deletePost error",error);
                     return false;
                }
   }
   async getPost(slug){
    try {
        return await this.databases.getDocument(
            config.appwriteDatabaseId,
            config.appwriteCollectionId,
            slug
        )
    } catch (error) {
         console.log("Appwrite service : getPost error",error);
         return false;
    }
   }
   async getPosts(query=[Query.equal("status","active")]){
      try {
        return await this.databases.listDocuments(
            config.appwriteDatabaseId,
            config.appwriteCollectionId,
            // [query=[Query.equal("status","active")]] if you don't use queries in parameters
            query,

        )
      } catch (error) {
         console.log("Appwrite service : getPosts error",error);
         return false;
      }
   }
   //file upload and delete service
   async uploadFile(file){
    try {
        return await this.bucket.createFile(
            config.appwriteBucketId,
            ID.unique(),
            file
        )
    } catch (error) {
         console.log("Appwrite service : uploadFile error",error);
         return false;
    }
   }
   async deleteFile(fileID){
      try {
         return await this.bucket.deleteFile(
            config.appwriteBucketId,
            fileID,
         )
         return true;
      } catch (error) {
        console.log("Appwrite service : deleteFile error",error);
        return false;
      }
   }
   getFilePreview(fileID){
    return this.bucket.getFilePreview(
           config.appwriteBucketId,
            fileID
    )
   
   }
   
}
const service = new Service();
export default service;