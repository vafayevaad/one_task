// const parts = ['/home', 'user', 'documents']
// const fileName = 'notes.txt'
// const fullPath = parts.join('/') + '/' + fileName
// console.log(fullPath);




// const files = ['document.pdf', 'photo.jpeg', 'archive.zip']
// files.forEach(file => {
//   const a = file.substring(file.lastIndexOf('.'))
//   console.log(a);
// })



// const orginalPath = 'D:/movies/horror/movies.mkv'
// const newPath = orginalPath.replace('D:', 'E:')
// console.log(newPath);




// const os = require('os')
// const userInfo = os.userInfo()
// const homeDir = os.homedir()

// console.log('Foydalanuvchi: ' + userInfo.username)
// console.log('Home katalogi: ' + homeDir);



// const { log } = require('console')
// const os = require('os')
// const interfaces = os.networkInterfaces()
// for (const name in interfaces) {
//   interfaces[name].forEach(iface => {
//     if (iface.family === 'IPv4' && !iface.internal) {
//       console.log(`Interfeys: ${name}, IP: ${iface.address}, MAC: ${iface.mac}`);
//     }
//   })
// }