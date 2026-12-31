import re
E1="So, one or two? Send this to %s. This is NeuroMot. One brain story at a time."
P="'NeuroMot':'nˈʊɹoʊ mˈɑːt',"
X="Save this for your exam. "
S={
34:(8154,"{"+P+"'Dejerine':'dˌeɪʒəɹˈiːn'}",[
('hook','One day, he could not read a single word. But he could still write.',.3),
('ask','You must lose one. One, reading. Two, writing.',.3),
('who','Paris, eighteen eighty-seven. The patient was a retired merchant, sixty-eight years old. His neurologist was Jules Dejerine.',.35),
('odd','He could write a sentence. Then he looked at it, and could not read it.',.35),
('aut','After he died, Dejerine studied his brain. The damage was at the back, on the left side.',.35),
('why','The right side could still see the letters. But the bridge to the left side was cut. So the words never reached the language area.',.35),
('exam',X+'Can write, but cannot read. Left occipital lobe, and the back of the corpus callosum.',.35),
('end',E1%'a friend who loves reading',.4)]),
35:(8155,"{"+P+"'Hughlings':'hjˈuːlɪŋz'}",[
('hook','The seizure started in his hand. Then it moved up his arm. Then, his face.',.3),
('ask','You discover something. One, you explain it first. Two, you prove it first.',.3),
('who','London, the eighteen sixties. The neurologist John Hughlings Jackson watched how seizures moved.',.35),
('idea','They moved in order. So he had an idea. The brain must have a map of the body.',.35),
('sev','In eighteen seventy he published his study. The same year, two Germans moved the legs of dogs, with electricity on the brain.',.35),
('map','Now we know the map. The hand area is next to the face. The leg is at the top.',.35),
('exam',X+'Shaking that spreads from the hand to the arm. A focal seizure, from the opposite side of the brain.',.35),
('end',E1%'a friend who notices everything',.4)]),
36:(8156,"{"+P+"'Quincke':'kvˈɪŋkə','Wiesbaden':'vˈiːsbɑːdən','lumbar':'lˈʌmbɑːɹ'}",[
('hook','The pressure in the head was too high. So he put a needle in the back.',.3),
('ask','Your doctor says, lumbar puncture. One, you say yes. Two, you ask for another test.',.3),
('who','Germany, eighteen ninety-one. Heinrich Quincke tells a medical congress about a new method.',.35),
('how','A thin needle goes between two bones of the lower back. Clear fluid comes out, and he measures its pressure.',.35),
('cord','Why so low? In adults, the spinal cord ends higher up. Below it there are only nerve roots, floating in fluid.',.35),
('wyn','The same year in London, Walter Wynter drained the fluid with a tube. All four patients died. The needle stayed.',.35),
('exam',X+'The adult cord ends near L one or L two. The needle goes in at L three to L four, or one level below.',.35),
('end',E1%'a friend who is afraid of needles',.4)]),
37:(8157,"{"+P+"'Charcot':'ʃɑːɹkˈoʊ'}",[
('hook','At rest, her hand was still. When she reached for something, it shook.',.3),
('ask','You see a strange sign in someone you know. One, you tell them. Two, you wait and watch.',.3),
('who','Paris, the eighteen sixties. She was a housemaid. She worked for Jean-Martin Charcot, the great neurologist.',.35),
('dif','Doctors mixed up two kinds of shaking. One comes at rest. The other comes when you reach.',.35),
('aut','She got worse, and died in his hospital. In her nervous system, he found hard patches.',.35),
('mye','The patches damage myelin, the cover of the nerve. So the signals slow down, or stop. In eighteen sixty-eight, he taught it as one disease. Multiple sclerosis.',.35),
('exam',X+'Shaking at rest, think of Parkinson’s. Shaking when you reach, think of the cerebellum.',.35),
('end',E1%'your study partner',.4)]),
38:(8158,"{"+P+"'Kinnier':'kɪnˈɪɹ'}",[
('hook','He wrote two hundred and thirteen pages about one disease. And he missed the ring in the eye.',.3),
('ask','You made a great discovery, but missed one clue. One, you are proud. Two, you are angry.',.3),
('who','London, nineteen twelve. Samuel Kinnier Wilson is thirty-three. He describes young people who shake, and become stiff.',.35),
('two','He finds damage deep in the brain. And, damage in the liver. Two organs, one disease.',.35),
('ring','But two German eye doctors had already seen a brown ring, around the colored part of the eye. Wilson’s paper did not mention it.',.35),
('cop','Years later, the answer came. The ring is copper. The body cannot get rid of it.',.35),
('exam',X+'Young patient, shaking, and a sick liver. Look at the eyes. Think of copper.',.35),
('end',E1%'a friend who misses small details',.4)])}
src=open('newv.py').read();i=src.index("S={");j=src.index("src=open(")
exec(src[:i]+src[j:])
