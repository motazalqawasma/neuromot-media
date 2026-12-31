import sys,re
v=sys.argv[1];b=open(v+'/body.js').read();b=re.sub(r'//@(\w+)',lambda m:open(f'part_{m[1]}.js').read(),b);open(v+'/body_full.js','w').write(b)
s=open('build.py').read().replace("/body.js","/body_full.js");exec(compile(s,'build','exec'))
