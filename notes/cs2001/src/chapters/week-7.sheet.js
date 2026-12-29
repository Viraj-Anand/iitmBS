const mem={
 tiers:'[[Screen, logic, data. ~~ Screen, logic, data.]]',
 cursor:'[[Connect, cursor, execute, fetch, commit, close. ~~ Connect, cursor, execute, fetch, commit, close.]]',
 inject:'[[Never glue input into SQL. Pass it as a parameter. ~~ Input ko SQL mein kabhi mat chipkao. Parameter se do.]]'};
module.exports={mem,sheet:[['Applications',[
 ['Three tier','[[web apps ~~ web apps]]','=browser, application server, database','tiers','arch'],
 ['psycopg2','[[Python to PostgreSQL ~~ Python se PostgreSQL]]','=connect, cursor, execute, fetch, commit','cursor','python'],
 ['Fetch','[[read results ~~ results padho]]','=fetchone, fetchmany, fetchall move forward','[[Each continues where the last stopped. ~~ Har ek pichle ke aage se.]]','python'],
 ['Injection','[[security ~~ security]]','=execute(sql, params)','inject','inject']]]],
mistakes:['[[Forgetting commit after an insert or update. ~~ Insert ya update ke baad commit bhoolna.]]','[[Expecting fetchall to start from the first row again. ~~ fetchall se dobara pehli row ki umeed.]]','[[Treating escaping by hand as good enough. ~~ Haath se escape karne ko kaafi samajhna.]]']};
