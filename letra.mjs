import fs from 'fs'

let dobasok = fs.readFileSync("dobasok.txt", "utf-8");

// 2. feladat

console.log('2. feladat')

let mezo = 0;
let visszalepes = 0;

dobasok.forEach(element => {
    if(element = dobasok[0])
    {
        console.log(parseInt(`${element}\t`))
        mezo += parseInt(element);
    }
    else{
        console.log(`${mezo}\t`);
        mezo += parseInt(element);
    }
});

// 3. feladat

console.log('3. feladat')

for(i = 0; i < dobasok.length - 1; i++)
{
    if(dobasok[i + 1] < dobasok[i])
    {
        visszalepes += 1;
    }
}

console.log(`A játék során ${visszalepes} alkalommal lépett létrára.`);

// 4. feladat

console.log('4. feladat')

if(mezo > 45)
{
    console.log('A játékot befejezte');
}
else{
    console.log('A játékot abbahagyta');
}