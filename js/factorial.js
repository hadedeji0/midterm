function calculatePower()
{
    let output = 0;
    function factorial(input)
    {
        if (n === 0 || n === 1)
        {
            return 1;
        }

        for (let i = 1; i <= input; i++)
        {
            output *= i
        }
        document.getElementById("output").innerHTML = `<h1>${count}</h1>`;
    }
    return factorial;
}