export default function authUtil() {
    console.log('Bearer ' +
    (localStorage.getItem('user')
        ? JSON.parse(localStorage.getItem('user')).access_token
        : ''));
    return (
        'Bearer ' +
        (localStorage.getItem('user')
            ? JSON.parse(localStorage.getItem('user')).access_token
            : '')
    );
}