import SERVERURL from "./serverURL";
import commonAPI from "./commonAPI";


// saveVideoAPI -  use POST method, used by add component , to URL : http://localhost:3000/uploadVideos

 export const saveVideoAPI = async (videoDetails)=>{
    return await commonAPI("POST", `${SERVERURL}/uploadVideos`,videoDetails)
 }




 // getAllVideosAPI -  use POST method, used by add component , to URL : http://localhost:3000/uploadVideos

 export const getAllVideosAPI = async ()=>{
    return await commonAPI("GET", `${SERVERURL}/uploadVideos`,"")
 }

  // saveHistoryAPI -  use POST method, used by videocard component , to URL : http://localhost:3000/uploadVideos

  export const saveHistoryAPI = async (historyDetails)=>{
   return await commonAPI("POST", `${SERVERURL}/history`,historyDetails)
}


// getAllHistoryAPI  -  use POST method, used by videocard component , to URL : http://localhost:3000/uploadVideos

export const getAllHistoryAPI = async ()=>{
   return await commonAPI("GET", `${SERVERURL}/history`,"")
}

// deleteHistoryAPI  -  delete http request  , to URL : http://localhost:3000/uploadVideos from history when user clicked on delete button

export const deleteHistoryAPI  = async (id)=>{
   return await commonAPI("DELETE", `${SERVERURL}/history/${id}`,{})
}


// deleteVideoAPI  -  delete http request  , to URL : http://localhost:3000/uploadVideos from videocard when user clicked on delete button

export const deleteVideoAPI  = async (id)=>{
   return await commonAPI("DELETE", `${SERVERURL}/uploadVideos/${id}`,{})
}

// deleteVideoAPI  -  delete http request  , to URL : http://localhost:3000/uploadVideos from videocarsd when user clicked on delete button

export const saveCategoryAPI  = async (categoryDetails)=>{
   return await commonAPI("POST", `${SERVERURL}/categories/`,categoryDetails)
}


// deleteVideoAPI  -  delete http request  , to URL : http://localhost:3000/uploadVideos from videocarsd when user clicked on delete button

export const getAllCategoryAPI  = async ()=>{
   return await commonAPI("GET", `${SERVERURL}/categories/`,"")
}

// deleteCategoryAPI  -  delete http request  , to URL : http://localhost:3000/categories from category when user clicked on delete button

export const deleteCategoryAPI  = async (id)=>{
   return await commonAPI("DELETE", `${SERVERURL}/categories/${id}`,{})
}

// updateCategoryAPI  -  delete http request  , to URL : http://localhost:3000/categories/id from category when user drops a video ovder category

export const updateCategoryAPI  = async (categoryDetails)=>{
   return await commonAPI("PUT", `${SERVERURL}/categories/${categoryDetails?.id}`,categoryDetails)
}