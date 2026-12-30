import sys;v=sys.argv[1];b=open(f'{v}/body.js').read();c,b=b.split('//BODY\n');open(f'{v}/main.js','w').write(c+open('lib.js').read()+b)
