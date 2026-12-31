import re
E1="So, one or two? Send this to %s. This is NeuroMot. One brain story at a time."
P="'NeuroMot':'nˈʊɹoʊ mˈɑːt',"
X="Save this for your exam. "
S={
28:(8148,"{"+P+"'Brodmann':'bɹˈoʊdmən','Korbinian':'kɔːɹbˈiːniən'}",[
('hook','The most famous map of the brain has missing numbers.',.3),
('ask','Your best work gets rejected. One, you try again. Two, you walk away.',.3),
('who','Berlin, early nineteen hundreds. Korbinian Brodmann cuts brains into thin slices, and studies them under a microscope.',.35),
('map','In nineteen oh nine, he publishes his map. The numbers go up to fifty-two. But some are missing in humans. He found those areas only in other mammals.',.35),
('rej','His university in Berlin rejected his thesis. So he left for another one.',.35),
('die','He died at forty-nine. More than a hundred years later, we still use his numbers.',.35),
('exam',X+'Area four, movement. Area seventeen, vision. Area forty-four, speech.',.35),
('end',E1%'a friend whose work was rejected',.4)]),
29:(8149,"{"+P+"'Wren':'ɹˈɛn'}",[
('hook','The man who built a famous cathedral also drew the human brain.',.3),
('ask','You can have one talent. One, science. Two, art.',.3),
('who','Oxford, the sixteen sixties. Doctor Thomas Willis studies the brain. His friend Christopher Wren draws it.',.35),
('ink','They inject colored ink into the arteries. At the base of the brain, there is a ring.',.35),
('why','If one artery closes, blood can come from the other side. But in many people, the ring is not complete.',.35),
('word','The same book gave us a new word. Neurology.',.35),
('wren','And Wren? He became the architect of Saint Paul’s Cathedral.',.35),
('exam',X+'The circle of Willis. Most brain aneurysms grow near this ring.',.35),
('end',E1%'a friend who can draw',.4)]),
30:(8150,"{"+P+"'Economo':'ˌɛkənˈoʊmoʊ'}",[
('hook','Vienna, nineteen seventeen. Some patients slept day and night. Others could not sleep at all.',.3),
('ask','Choose one. One, you never need sleep. Two, you sleep perfectly every night.',.3),
('who','Constantin von Economo was a neurologist, and a pilot.',.35),
('look','He studied the brains of patients who died. The sleepy ones had damage at the back of the hypothalamus. The sleepless ones had damage at the front.',.35),
('idea','So he had an idea. The brain has one center for sleep, and another for waking.',.35),
('gone','The epidemic faded in the nineteen twenties. Nobody has proved what caused it.',.35),
('exam',X+'Front of the hypothalamus, sleep. Back of the hypothalamus, waking.',.35),
('end',E1%'a friend who never sleeps',.4)]),
31:(8151,"{"+P+"'Erb':'ˈɛɹp','Westphal':'vˈɛstfɑːl'}",[
('hook','Two doctors. One knee. The same journal, in the same month.',.3),
('ask','Someone has your idea at the same time. One, publish together. Two, race to be first.',.3),
('who','Germany, January eighteen seventy-five. Wilhelm Erb and Carl Westphal both write about the knee jerk.',.35),
('pap','Westphal was an editor of the journal. Both papers came out in the same issue. And Erb’s paper came first.',.35),
('dis','Erb said, this is a reflex. Westphal thought it was only the muscle. Erb was right.',.35),
('why','The hammer stretches the muscle. A signal runs to the spinal cord, and back. The brain is not needed.',.35),
('exam',X+'Knee jerk, L two to L four. Absent, think of the nerve. Too strong, think of the brain or the cord.',.35),
('end',E1%'a friend who shares credit',.4)]),
32:(8152,"{"+P+"'Horsley':'hˈɔːɹzli','Gowers':'ɡˈaʊɚz'}",[
('hook','His back hurt for almost three years. Then his legs stopped working.',.3),
('ask','The surgeon offers an operation that almost nobody has done. One, you say yes. Two, you say no.',.3),
('who','London, eighteen eighty-seven. There are no scans. The neurologist William Gowers examines the man, and says, a tumor is pressing on the cord.',.35),
('op','Victor Horsley is only thirty. He opens the spine, finds the tumor, and takes it out.',.35),
('pap','The title of their paper tells the end. Tumor of the spinal cord. Removal. Recovery.',.35),
('exam',X+'Back pain. Then weak legs. Then trouble passing urine. Think of pressure on the cord. It is an emergency.',.35),
('end',E1%'a future surgeon',.4)]),
33:(8153,"{"+P+"'Wernicke':'vˈɜːnɪkə','Broca':'bɹˈoʊkə'}",[
('hook','The patient speaks easily. But the words make no sense.',.3),
('ask','Which one is worse? One, you can’t speak. Two, you can’t understand.',.3),
('bro','Paul Broca had already found an area for making speech. It sits at the front.',.35),
('who','Then, in eighteen seventy-four, Carl Wernicke looked further back. He was still in his twenties.',.35),
('find','He found damage in the left temporal lobe. These patients speak, but they do not understand.',.35),
('link','He also said the two areas are connected. Cut the link, and the patient can’t repeat words.',.35),
('exam',X+'Broca, broken speech. Wernicke, fluent speech without sense.',.35),
('end',E1%'a friend who never listens',.4)])}
src=open('newv.py').read();i=src.index("S={");j=src.index("src=open(")
exec(src[:i]+src[j:])
