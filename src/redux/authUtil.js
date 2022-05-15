export default function authUtil() {
    return (
        'Bearer ' +
        (localStorage.getItem('user')
            ? JSON.parse(localStorage.getItem('user')).access_token
            : '')
    );
}