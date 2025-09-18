let ism = prompt("ismingizni kiriting")

if (ism.length > 1) {
  let harf_kiriting = prompt("biror harf kiriting")

  if (ism.includes(harf_kiriting)) {
    alert(`${ism} ismining ichida ${harf_kiriting} harfi mavjud `)
  } else {
    alert(`${ism} ismining ichida ${harf_kiriting} harfi mavjud emas `)

  }
}
else{
  alert("siz yaroqsiz bo'lgan ma'lumot kirgazdingiz")

  let ism = prompt("ismingizni kiriting")

  let harf_kiriting = prompt("birorta harf kiriting")

  if (ism.includes(harf_kiriting)) {
    alert(`${ism} ismining ichida ${harf_kiriting} harfi mavjud `)
  }
  else {
   alert(`${ism} ismining ichida ${harf_kiriting} harfi mavjud emas `)
  }
}
