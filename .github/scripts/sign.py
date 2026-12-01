import os, re
p = 'app/build.gradle'
s = open(p).read()
s = re.sub(r'versionCode \d+', 'versionCode ' + str(int(os.environ['GITHUB_RUN_NUMBER']) + 10), s)
s = re.sub(r'versionName "[^"]*"', 'versionName "1.3"', s)
pw = os.environ['KS_PASSWORD']
sc = ('    signingConfigs {\n        release {\n            storeFile file("upload.jks")\n'
      '            storePassword "%s"\n            keyAlias "upload"\n            keyPassword "%s"\n        }\n    }\n    buildTypes {') % (pw, pw)
s = s.replace('    buildTypes {', sc, 1)
s = s.replace('buildTypes {\n        release {', 'buildTypes {\n        release {\n            signingConfig signingConfigs.release', 1)
open(p, 'w').write(s)
