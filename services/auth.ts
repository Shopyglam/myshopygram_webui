export function getAuthToken() {
    if (typeof window !== 'undefined') {
         const Token = localStorage.getItem('Token');
         console.log(Token);
         
         return Token;
    }
    console.log('kkk');
}