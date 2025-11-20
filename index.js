
function mistralChat(prompt) {
    return fetch("https://api.mistral.ai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": "Bearer yhfASdBDzbZ677CY3xXMrMGHIvjKIJoa",
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "mistral-small",
            messages: [
                { role: "system", content: "You are an astrology expert who gives baby names based on the stars." },
                { role: "user", content: prompt }
            ],
            temperature: 0.7,
            max_tokens: 512
        })
    })
        .then(res => res.json())
        .then(data => {
            const content = data.choices?.[0]?.message?.content;
            console.log(content);
            document.querySelector('#result').innerHTML= content
        });
}

// 1. Vælg elementer fra HTML
const bdate = document.querySelector('#bdate');
const bplace = document.querySelector('#bplace');
const btime = document.querySelector('#btime');
const submitbutton = document.querySelector('#submitbutton');

// 2. Tilføj event listener på knappen
// Når brugeren klikker på "Submit", udføres
submitbutton.addEventListener('click', function () {
    console.log("Button clicked!");

    // 3. Hent brugerens inputværdier
// Vi læser værdierne fra inputfelterne og gemmer dem i variabler
    const bdatevalue = bdate.value;
    const bplacevalue = bplace.value;
    const btimevalue = btime.value;

    // Log inputværdierne for at se, om de bliver hentet korrekt
    console.log(bdatevalue, bplacevalue, btimevalue);

    // Log resultatet for debugging
    const result = `
    Birth Date: ${bdatevalue}
    Birth Place: ${bplacevalue}
    Birth Time: ${btimevalue}
    `;

    console.log(result);

//prompt const
    const prompt = `
        from these Baby birth details:
        - Date: ${bdatevalue}
        - Place: ${bplacevalue}
        - Time: ${btimevalue}
        
Please give me two names, one for baby-boys and one for baby-girls.
        Please give the best possible baby names based on astrology,
        including meaning and why it matches the star influences.
        
        using this html structure:
        
        h2- Boy name
br
    h5- name
br
        h3- meaning
br
        h3- why it matches the star influences
br
        - h4- date
br

        - h4- time
br
        - h4- place
br
        h2- Girl name
br
    h5- name
br
        h3- meaning
br
        h3- why it matches the star influences
br
        - h4- date
br

        - h4- time
br
        - h4- place
br
        
        all text should be in p tags
        
        remove the ###boy name and ###girl name 
        `;
    // Her kalder vi  mistralChat (result);
    mistralChat(prompt);


    // vis at den loader
    document.querySelector('#result').innerHTML = "Loading your baby's name... ";

    // kald api'en og vis svaret for brugeren
    mistralChat(prompt)

    // log i consollen
    console.log(result);

    return result;
});



