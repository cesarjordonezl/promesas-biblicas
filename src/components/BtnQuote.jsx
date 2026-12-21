import getRamdomElemArray from "../utils/getRandomElemArray"


const BtnQuote = ({ setQuote, phrases, setNumberBg, quote }) => {
 
 const handleRandomPhrase = () => {
  let newPhrase = getRamdomElemArray(phrases)

  while (newPhrase.reference === quote.reference) {
    newPhrase = getRamdomElemArray(phrases)
  }

  setQuote(newPhrase)
  setNumberBg(getRamdomElemArray([1, 2, 3, 4]))
}
 
  return (
    <button className="container_btn" onClick={handleRandomPhrase}>📙 Lee otra Promesa para ti. 📙</button>
  )
}

export default BtnQuote