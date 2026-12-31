// Everything that belongs to one site. key: short prefix for what the browser remembers (theme, progress), different for every site.
module.exports={
 name:'Deep learning for computer vision',key:'dlcv',
 desc:'Interactive notes on computer vision: filters, features, convolutional networks, detection, segmentation, transformers, generative models and vision with language.',
 intro:'Interactive notes on how a computer gets from a grid of numbers to what is in the picture. Change the numbers, make a guess before each demo, and answer the questions as you read.',
 links:[['Weeks','#chapters'],['Cheat sheet','cheat-all.html'],['Interview','interview.html'],['Advanced','advanced.html']],
 // weeks as in the lectures. beyond: chapters the lectures do not have
 weeks:[[1,['image','filters','frequency']],[2,['edges','corners','sift','grouping']],[3,['neural','training','regular']],[4,['cnn','arch']],[5,['arch:incep|GoogLeNet, ResNet and DenseNet','efficient','transfer','explain']],[6,['boxes','twostage','onestage','segment']],[7,['rnn','video']],[8,['attention']],[9,['vit','detr']],[10,['flows','gan','vae']],[11,['diffusion']],[12,['metric','selfsup','clip']]],
 beyond:['camera','matching','pose','translate','threed','fewshot','compress','robust'],
 lib:['im.js','fft.js','views.js'],
 play:null};
