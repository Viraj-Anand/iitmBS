module.exports={mem:{
numpy:'[[NumPy arrays vectorise maths and slice like lists, even in two dimensions. ~~ NumPy arrays maths ko vectorise karte hain aur lists jaisa slice hote hain, 2D mein bhi.]]',
pandas:'[[df.loc uses labels, df.iloc uses position, df[condition] filters rows. ~~ df.loc labels use karta hai, df.iloc position, df[condition] rows filter karta hai.]]',
plot:'[[plt.plot for lines, plt.scatter for points, plt.bar for bars. ~~ plt.plot line ke liye, plt.scatter points ke liye, plt.bar bars ke liye.]]'
},
sheet:[
['NumPy and Pandas',[
 ['Arrays','[[vectorised maths ~~ vectorised maths]]','=a + 1 adds to every element','numpy','numpy'],
 ['DataFrames','[[loc, iloc, filtering ~~ loc, iloc, filtering]]','=df[df[col] > x]','pandas','pandas']
]],
['Plotting',[
 ['Matplotlib','[[plot, scatter, bar ~~ plot, scatter, bar]]','=label and show','plot','plot']
]]
],
mistakes:[
'[[Forgetting that a NumPy slice excludes the end index, just like a list. ~~ Ye bhool jaana ki NumPy slice bhi list jaisa end index shaamil nahi karta.]]',
'[[Confusing df.loc (by label) with df.iloc (by position). ~~ df.loc (label se) ko df.iloc (position se) se mila dena.]]'
]};
