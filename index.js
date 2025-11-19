let q1 = confirm("هل انت متزوج؟");
let value = prompt("ادخل قيمة الميراث");
if (q1 == true) {
    let q2 = confirm('هل لديك اولاد؟');
    if (q2 == true){
        let q3 = prompt ("كم عدد الولاد؟");
        let q4 = prompt("كم عددالبنات؟");
        let resultwife1 = (value * 1/8 );
        let resulthusband1 = (value - resultwife1) * 1/4 ;
        let aftertake = (value - resulthusband1 - resultwife1);
        let boys = ( aftertake * 3/4 ) / q3;
        let girls = (boys * 1/2) /q4 ;
        document.writeln("نصيب البنت  " + " " + girls);
        document.writeln("نصيب الابن  " + " " + boys);
        document.writeln("نصيب الزوج " + " " + resulthusband1);
        document.writeln("نصيب الزوجة " + " " + resultwife1);
    }else{
        let resultwife2 = (value * 1/4);
        let resulthusband2 = (value - resultwife2);
        document.writeln('ميراث الزوجة' + ' '+ resultwife2);
        document.writeln('ميراث الزوج ' + " " + resulthusband2);
    }
} else {
  document.writeln("الميراث كله هيتوزع على الزوج وحده و قيمته " + " "+ value);
}
