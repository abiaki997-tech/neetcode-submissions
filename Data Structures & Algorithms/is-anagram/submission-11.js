class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
       if(s.length != t.length){
        return false
    }


    let obj1={}

    for(let i=0;i<s.length;i++){
        let value = obj1[s[i]]
        if(value){
            obj1[s[i]] = value + 1
        }else{
            obj1[s[i]] = 1
        }
    }

    console.log(obj1)

    let obj2={}

    for(let i=0;i<t.length;i++){
        let value = obj2[t[i]]
        if(value){
            obj2[t[i]] = value + 1
        }else{
            obj2[t[i]] = 1
        } 
    }

    for (let i= 0 ;i<s.length;i++){
        let key = s[i]

        if(obj1[key] != obj2[key]){
            return false
        }
    }
    
    return true
    }
}
