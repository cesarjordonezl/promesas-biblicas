const Quote = ({ phrase }) => {

  const categoryIcons = {
    "dirección": "🧭",
    "sanidad": "❤️‍🩹",
    "oración": "🙏",
    "paz": "🕊️",
    "fortaleza": "💪",
    "esperanza": "🌅",
    "protección": "🛡️",
    "amor": "❤️",
    "vida eterna": "✨",
    "valentía": "🦁",
    "perdón": "🤍",
    "fe": "✝️"
  }

  const categoryColors = {
  "dirección": "#1565c0",
  "sanidad": "#c2185b",
  "oración": "#7b1fa2",
  "paz": "#0288d1",
  "fortaleza": "#e65100",
  "esperanza": "#b8860b",
  "protección": "#2e7d32",
  "amor": "#c62828",
  "vida eterna": "#512da8",
  "valentía": "#ad5a00",
  "perdón": "#607d8b",
  "fe": "#5d4037"
}
     console.log("Categoría recibida:", phrase.category)
  return (
    <div>
      <p className="container_phrase">
        {phrase.phrase}
      </p>

      <p className="container_reference">
        {phrase.reference}
      </p>

    <p
  key={phrase.reference}
  className="container_category"
  style={{
    backgroundColor: categoryColors[phrase.category]
  }}
>
  {categoryIcons[phrase.category]} {phrase.category}
</p>
    </div>
  )
}

export default Quote
