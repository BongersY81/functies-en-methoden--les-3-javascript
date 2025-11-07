// Je gaat functies schrijven die we kunnen hergebruiken om sommige emailadressen te checken. Nu zul je gaan merken hoe handig functies kunnen zijn!
// Je zult hier methoden van het String Object voor nodig hebben, dus pak de paragraaf op EdHub over het String Object er even bij.


/* Opdracht  1 */
// Schrijf een functie genaamd getEmailDomain, die een emailadres verwacht en de domeinnaam teruggeeft. Een domeinnaam is hetgeen dat na het @ in het adres staat
// ---- Verwachte uitkomsten:
// getEmailDomain("n.eeken@novi-education.nl") geeft novi-education.nl
// getEmailDomain("t.mellink@novi.nl") geeft novi.nl
// getEmailDomain("a.wiersma@outlook.com") geeft outlook.com

function getEmailDomain(emailAddress) {
    const indexStartDomainName = emailAddress.indexOf("@");
    return emailAddress.substring(indexStartDomainName + 1);
}

// console.log(getEmailDomain("n.eeken@novi-education.nl"));

function getEmailDomain(emailAddress) {
    const domainName = emailAddress.split('@');
    return domainName[1]
}

// console.log(getEmailDomain('n.eeken@novi-education.nl'));


// Schrijf een functie genaamd typeOfEmail, die een emailadres verwacht. De functie checkt of het emailadres een novi domein heeft (medewerker), een  novi-education domein (student), of extern domein (zoals gmail of outlook)
// typeOfEmail("n.eeken@novi-education.nl") geeft "Student"
// typeOfEmail("t.mellink@novi.nl") geeft geeft "Medewerker"
// typeOfEmail("novi.nlaapjesk@outlook.com") geeft geeft "Extern" <-- deze moet het ook doen!
// typeOfEmail("a.wiersma@outlook.com") geeft "Extern"

function typeOfEmail(emailAddress) {
    const domainSplit = emailAddress.split('@');
    const domainName = domainSplit[1];

    switch (domainName) {
        case "novi.nl":
            return "Medewerker";
        case "novi-education.nl":
            return "Student";
        default:
            return "Extern";
    }
}

// console.log(typeOfEmail("t.mellink@novi.nl"));
// console.log(typeOfEmail("n.eeken@novi-education.nl"));
// console.log(typeOfEmail("novi.nlaapjesk@outlook.com"));
// console.log(typeOfEmail("a.wiersma@outlook.com"));


/* Opdracht  3 */
// Schrijf een functie genaamd checkEmailValidity, die een emailadres verwacht en checkt of het emailadres valide is. De functie returned true of false, afhankelijk van de uitkomst.
// Een emailadres is valide wanneer:
// * Er een @ in voorkomt
// * Er géén , in voorkomt
// * Er géén . in voorkomt als allerlaatste karakter (dus hotmail.com is valide, net als outlook.nl, maar outlooknl. niet)
// ---- Verwachte uitkomsten:
// checkEmailValidity.("neeken@novi.nl") geeft true - want @ en punt op de juiste plek
// checkEmailValidity("tessmellink@novi.nl") geeft true - want @ en punt op de juiste plek
// checkEmailValidity("n.eekenanovi.nl") geeft false - want geen @
// checkEmailValidity("n.eeken@novinl.") geeft false - want de punt mag niet als laatst
// checkEmailValidity("tessmellink@novi,nl") geeft false - want er staat een komma in

function checkEmailValidity(email) {
    const hasAtSymbol = email.includes("@");
    const hasNoComma = !email.includes(",");
    const hasNoDotAtTheEnd = !email.endsWith(".");

    if (hasAtSymbol && hasNoComma && hasNoDotAtTheEnd) {
        return true;
    } else {
        return false;

    }
}

// console.log(checkEmailValidity("n.eeken@novi.nl"));
// console.log(checkEmailValidity("tessmellink@novi.nl"));
// console.log(checkEmailValidity("n.eekenanovi.nl"));
// console.log(checkEmailValidity("n.eeken@novinl."));
// console.log(checkEmailValidity("tessmellink@novi,nl"));
