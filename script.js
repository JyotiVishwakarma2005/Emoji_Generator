let url = "https://emojihub.yurace.pro/api/all";
let response = fetch(url);
response.then((json)=>{
    return json.json()
}).then((value)=>{
//     const randomIndex = value[Math.floor(Math.random() * value.length)]
// let hexCode = randomIndex.unicode[0].slice(2)
let btn1 = document.getElementById("btn1")
let emoji_container = document.getElementById("emoji-container")
btn1.addEventListener("click",()=>{
    let unicode = document.getElementById("unicode")
    const randomIndex = value[Math.floor(Math.random() * value.length)]
let hexCode = randomIndex.unicode[0].slice(2)
 unicode.textContent = `\\u{${hexCode}}`
    const emojiChar = String.fromCodePoint(parseInt(hexCode, 16));
    emoji_container.textContent = emojiChar
})
})

document.getElementById("copy").addEventListener("click",()=>{
    const unicodeText = document.getElementById("unicode").textContent;
  
  navigator.clipboard.writeText(unicodeText)
    .then(() => {
      alert("Copied to clipboard!");
    })
    .catch(err => {
      console.error("Failed to copy: ", err);
    });
})

const emoji = '\u{1F60A}'; // 😊
document.getElementById('emoji-container').textContent = emoji;



