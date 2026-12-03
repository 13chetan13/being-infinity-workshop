

var users=[
    {
        "n":"John","g":"M","i":"john.png"
    },
    {
        "n":"Jane","g":"F","i":"jane.png"
    }
]
var ci = 0;

function toggle()
{
    ci = (ci+1)%2;
    var i = document.getElementById("i1");
    var n = document.getElementById("n1");
    var g = document.getElementById("g1");    
    i.src = users[ci].i;
    n.innerHTML = users[ci].n;
    g.innerHTML = users[ci].g;
}