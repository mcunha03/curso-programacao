// callback -  chama a proxima funcao quando a primeira acabar,, eu acho?! 

function random (min = 1000, max = 3000){
    const r = Math.random() *(max - min) + min; 
    return Math.floor(r);
};

function f1(callback) {
    setTimeout(function() {
        console.log('f1');
        callback();
    }, random())
}
function f2(callback) {
    setTimeout(function() {
        console.log('f2');
        callback();
    }, random())
}
function f3(callback) {
    setTimeout(function() {
        console.log('f3');
        callback();
    }, random())
}

f1(f1Callback);

function f1Callback() {
    f2(f2Callback);
}
function f2Callback() {
    f3(f3Callback);
}
function f3Callback() {
    console.log('ola mundo');
}

/* outra opção, mas e menos usada pois fica muito codigo e bagunçado

f1(function() {
    f2(function() {
        f3(function() {
            console.log('ola mundo');
        });
    });
});
*/
