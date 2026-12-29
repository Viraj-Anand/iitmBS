module.exports={mem:{orm:'[[Not null unless nullable: true. ~~ nullable: true na ho to NOT NULL.]]',repo:'[[create builds, save writes. ~~ create banata, save likhta.]]',query:'[[take is limit, skip is offset. ~~ take limit, skip offset.]]'},
sheet:[['TypeORM',[
['Entity','[[table ~~ table]]','=@Entity class','orm','orm'],
['initialize','[[first ~~ pehle]]','=before getRepository','repo','repo'],
['create / save','[[memory / DB ~~ memory / DB]]','=only save writes','repo','repo'],
['take, skip','[[paging ~~ paging]]','=LIMIT and OFFSET','query','query'],
['N+1','[[pitfall ~~ galti]]','=one query per row in a loop','query','query']]]],
mistakes:['[[Assuming create() stored the row ~~ create() ko save samajhna]]']};
