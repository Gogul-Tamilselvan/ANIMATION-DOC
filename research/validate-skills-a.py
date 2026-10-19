import importlib.util,json,pathlib,sys
validator_path=pathlib.Path('C:/Users/Gogul Tamilselvan/.codex/skills/.system/skill-creator/scripts/quick_validate.py')
spec=importlib.util.spec_from_file_location('skill_validate',validator_path)
mod=importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
base=pathlib.Path(__file__).resolve().parents[1]
results=[]
for folder in sorted((base/'skills').iterdir()):
 if folder.is_dir():
  try: valid,message=mod.validate_skill(folder)
  except Exception as exc: valid,message=False,str(exc)
  results.append({'skill':folder.name,'valid':valid,'message':message})
print(json.dumps({'method':'Bundled Python invoking exact skill-creator quick_validate.py validate_skill function once per folder', 'results':results}))
