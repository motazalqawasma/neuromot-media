import os,re,shutil,subprocess
A='A';S={
25:(8145,"{'NeuroMot':'nˈʊɹoʊ mˈɑːt','Cushing':'kˈʊʃɪŋ'}",[
('hook','Under a student dorm at Yale, there was a locked room. Inside, hundreds of human brains.',.3),
('ask','You find a way in. What do you do? One, go inside. Two, walk away.',.3),
('who','The brains came from the patients of Harvey Cushing, a father of modern neurosurgery.',.3),
('start','In nineteen oh two, a lab lost one of his specimens. So he began to keep everything. More than two thousand cases.',.35),
('dorm','After he died, the jars ended up in a basement. Students opened the door with a screwdriver, went in, and signed their names.',.35),
('home','In twenty ten, the brains got a real home. A museum at Yale.',.35),
('exam','Save this for your exam. The Cushing reflex. When pressure in the skull goes up, blood pressure rises, the pulse slows, and breathing turns irregular.',.35),
('twist','One lost specimen started it. Then hundreds were forgotten.',.35),
('end','So, one or two? Send this to your bravest friend. This is NeuroMot. One brain story at a time.',.4)]),
26:(8146,"{'NeuroMot':'nˈʊɹoʊ mˈɑːt','Guillain':'ɡiːˈæn','Barré':'bəɹˈeɪ','Strohl':'stɹˈoʊl'}",[
('hook','Three doctors described this disease. Only two got their names on it.',.3),
('ask','Your name is left off your own discovery. One, you fight for it. Two, you let it go.',.3),
('year','France, nineteen sixteen. Two soldiers grow weak. Their reflexes are gone.',.3),
('three','Guillain, Barré and Strohl study them together. Strohl records the reflexes.',.35),
('csf','Then they test the spinal fluid. The protein is high, but the cells are normal. Both soldiers get better.',.35),
('name','In nineteen twenty-seven, the disease gets its name. Guillain is in it. Barré is in it. Strohl is not. Nobody knows for sure why.',.35),
('why','Today we know more. The body attacks its own nerves. Often, it strips off their cover, and the signal fails.',.35),
('exam','Save this for your exam. Weakness that climbs from the legs. Reflexes gone. High protein, normal cells.',.35),
('twist','So today, say all three. Guillain, Barré, Strohl.',.35),
('end','So, one or two? Send this to a friend who did the work and got no credit. This is NeuroMot. One brain story at a time.',.4)]),
27:(8147,"{'NeuroMot':'nˈʊɹoʊ mˈɑːt','Bier':'bˈɪɹ','Kiel':'kˈiːl'}",[
('hook','He let his assistant put a needle in his spine. But the syringe did not fit.',.3),
('ask','Nine days in bed for one discovery. Was it worth it? One, yes. Two, no.',.3),
('who','Kiel, Germany, eighteen ninety-eight. August Bier wants to numb only the legs, while the patient stays awake.',.3),
('leak','It worked on six patients. Now he tries it on himself. But his spinal fluid runs out, and the drug is lost.',.35),
('swap','So they change places. The assistant gets the needle. Bier pinches his legs, and hits his shin. No pain.',.35),
('party','That night, they celebrate. The next day, Bier stands up, and his head hurts. He lies flat, and the pain is gone.',.35),
('why','The needle leaves a small hole. Fluid leaks out, and the pressure around the brain drops.',.35),
('exam','Save this for your exam. Headache after a spinal needle. Worse standing. Better lying flat.',.35),
('twist','The test failed on him. But it taught us the headache.',.35),
('end','So, one or two? Send this to a friend who had a spinal needle. This is NeuroMot. One brain story at a time.',.4)])}
src=open('v21/voice.py').read()
for n,(port,fix,L) in S.items():
    d=f'v{n}';os.makedirs(d,exist_ok=True)
    if not os.path.lexists(d+'/node_modules'):os.symlink(os.readlink('v23/node_modules'),d+'/node_modules')
    t=re.sub(r"^FIX=.*$",lambda m:"FIX="+fix,src,flags=re.M);t=re.sub(r"^L=\[.*?\]\n(?=def)",lambda m:"L="+repr(L)+"\n",t,flags=re.M|re.S);open(d+'/voice.py','w').write(t)
    shutil.copy('v23/index.html',d);shutil.copy('v23/sheet.py',d)
    for f in('shot.py','render.py'):open(f'{d}/{f}','w').write(open('v23/'+f).read().replace('8143',str(port)).replace('/work/v23/',f'/work/v{n}/'))
    print(n,subprocess.run(['python3','voice.py'],cwd=d,capture_output=True,text=True).stdout.replace('\n',' | '))
