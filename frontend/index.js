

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


function random()
{
    fetch("https://randomuser.me/api").then(
        function(res){
            return res.json();
        }
    ).then(function(data){

        var i = document.getElementById("i1");
        var n = document.getElementById("n1");
        var g = document.getElementById("g1");    
        i.src = data.results[0].picture.large;
        n.innerHTML = data.results[0].name.first +" "+data.results[0].name.last;
        g.innerHTML = data.results[0].gender;  

    }).catch({
        function(err){
            console.log(err);
        }
    })

}


function myrandom()
{
    fetch("/api/users/randomuser").then(
        function(res){
            return res.json();
        }
    ).then(function(data){

        var i = document.getElementById("i1");
        var n = document.getElementById("n1");
        var g = document.getElementById("g1");    
        i.src = data.image;
        n.innerHTML = data.name;
        g.innerHTML = data.gender;  

    }).catch(
        function(err){
            console.log(err);
        }
    )

}