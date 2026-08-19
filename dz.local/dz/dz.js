var marks = [];
var avg=0,min,max;
var b=10;

for(let i = 0; i<b; i++)
{
    marks.push( Math.floor(Math.random() * 10) );
    if(i==0)
    {
        min=marks[i];
        max=marks[i];
    }
    if(max<marks[i])
    {
        max=marks[i];
    }
    if(min>marks[i])
    {
        min=marks[i];
    }
    avg+=marks[i];
    console.log(marks[i]);
}
document.writeln('среднее значение=',Math.floor(avg),'<br>','минимальное значение=',min,'<br>','максимальное значение=', max);
