const mem={
 state:'[[No reducer: overwrite. add_messages: append. ~~ Reducer nahi: overwrite. add_messages: jodo.]]',
 graph:'[[Nodes, edges from START to END, compile, invoke. ~~ Nodes, START se END edges, compile, invoke.]]',
 router:'[[Every label needs a destination. ~~ Har label ka destination chahiye.]]',
 cost:'[[n tool calls means n + 1 reasoning steps. ~~ n tool calls matlab n + 1 reasoning steps.]]'};
module.exports={mem,sheet:[['LangGraph',[
 ['State','[[shared data ~~ saanjha data]]','=TypedDict, optional reducer','state','state'],
 ['Build','[[make the graph ~~ graph banao]]','=add_node, add_edge, compile, invoke','graph','graph'],
 ['Route','[[branch ~~ shaakha]]','=add_conditional_edges(node, fn, mapping)','router','router'],
 ['ReAct','[[agent loop ~~ agent loop]]','=reason, act, observe','[[Limit the steps. ~~ Steps ki seema rakho.]]','react'],
 ['Cost','[[model calls ~~ model calls]]','\\text{steps}=n+1','cost','cost']]]],
mistakes:['[[Forgetting the entry point. ~~ Entry point bhoolna.]]','[[Router labels that do not match the mapping keys. ~~ Router labels aur mapping keys alag.]]','[[Not looping the tool node back to the agent. ~~ Tool node ko agent par wapas na jodna.]]']};
