# Wraps dist/index.html as the artifact's page (the publisher adds the doctype/head/body skeleton).
import re
s=open('dist/index.html').read()
title=re.search(r'<title>.*?</title>',s).group(0)
links=''.join(re.findall(r'<link rel="(?:stylesheet|icon)"[^>]*>',s))
scripts=''.join(re.findall(r'<script>.*?</script>',s,re.S))+re.search(r'<script type="application/ld\+json">.*?</script>',s,re.S).group(0)
body=re.search(r'<body>(.*)</body>',s,re.S).group(1)
open('dist/_artifact-index.html','w').write(f'{title}<meta name="color-scheme" content="light"><style>:root{{color-scheme:light}}body{{margin:0;background:#EFECE4}}</style>{links}{scripts}{body}')
