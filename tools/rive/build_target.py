"""Rebuild the landing-page target using the configured Polymation MCP."""
import sys, json, math
from pathlib import Path
sys.path.insert(0, '/Users/fernando/.codex/skills/polymation-rive/scripts')
from mcp import Polymation
root=Path(__file__).resolve().parents[2]
plan=[]
def add(tool_name, **args): plan.append({'name':'use_tool','arguments':{'name':tool_name,'arguments':args}})
add('create_project',width=520,height=520,artboardName='ZeroPoint Target')
for i,size in enumerate([450,300,150]):
 name=f'ring_{i}'
 add('add_ellipse',artboard='ZeroPoint Target',name=name,x=260,y=260,width=size,height=size)
 add('set_stroke',shape=name,color='#FFFF5100',thickness=3)
add('add_ellipse',artboard='ZeroPoint Target',name='center',x=260,y=260,width=16,height=16)
add('set_fill',shape='center',color='#FFFF5100')
add('add_ellipse',artboard='ZeroPoint Target',name='orbit',x=260,y=35,width=13,height=13)
add('set_fill',shape='orbit',color='#FFFF5100')
add('create_animation',artboard='ZeroPoint Target',name='Breathe',fps=60,duration=480,loop=1)
for i in range(3):
 for prop in ['scaleX','scaleY']:
  add('add_keyframe',animation='Breathe',objectName=f'ring_{i}',propertyName=prop,keyframes=[{'frame':0,'value':1,'easing':'easeInOutSine'},{'frame':240,'value':1.035+i*.018,'easing':'easeInOutSine'},{'frame':480,'value':1}])
for prop,fn in [('x',math.sin),('y',lambda t:-math.cos(t))]:
 add('add_keyframe',animation='Breathe',objectName='orbit',propertyName=prop,keyframes=[{'frame':i*10,'value':260+225*fn(i*math.tau/48)} for i in range(49)])
add('export_riv',path=str(root/'assets/animations/target.riv'))
add('validate_riv_runtime',inputPath=str(root/'assets/animations/target.riv'))
add('preview_riv_gif',inputPath=str(root/'assets/animations/target.riv'),outputPath=str(root/'docs/design/desktop-motion/target-isolated.gif'),animation='Breathe',frames=64,fps=8,width=400,height=400,background='#f7f7f2')
(root/'tools/rive/target-plan.json').write_text(json.dumps(plan,indent=2))
c=Polymation()
try:
 results=[]
 for req in plan:
  r=c.call(req['name'],req['arguments']);results.append(r)
  if req['arguments']['name'] in ['export_riv','validate_riv_runtime','preview_riv_gif']: print(json.dumps(r),flush=True)
 (root/'docs/design/desktop-motion/polymation-validation.json').write_text(json.dumps(results[-3:],indent=2))
finally:c.close()
