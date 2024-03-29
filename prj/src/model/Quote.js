class Quote {
    constructor (content, author) {
        author = author??'unknown'
        content = content.toUpperCase()
        Object.assign(this, {content, author})
    }
}

const QUOTE_DUMP = [
    new Quote("get up and go to the gym!", 'belmarmotiv8'),
    new Quote("can you imagine how much i'm in heaven?", 'Arnie'),
    new Quote("Yeah buddy, lightweight!", 'Ronnie'),
    new Quote("We got gains to make, we got money to make!", 'belmarmotiv8'),
    new Quote("wakey wakey :))) It's time to workout!", 'belmarmotiv8'),
    new Quote("there's only today! stop wasting time!", 'belmarmotiv8'),
    new Quote("Aufgeregt? Come on!", 'Thomas Hayo'),
    new Quote("Keine Gicht, sondern Pflicht!")
]
function randomQuote() {
    return QUOTE_DUMP[Math.floor((Math.random()*QUOTE_DUMP.length))]
}

export {randomQuote}