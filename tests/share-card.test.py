from html.parser import HTMLParser
from pathlib import Path


class ReleasePage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.elements = []
        self.version = ''
        self.read_version = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.elements.append((tag, attrs))
        if tag == 'span' and attrs.get('id') == 'ver':
            self.read_version = True

    def handle_endtag(self, tag):
        if tag == 'span':
            self.read_version = False

    def handle_data(self, data):
        if self.read_version:
            self.version += data.strip()

    def matching(self, tag, **attrs):
        return [element for name, element in self.elements
                if name == tag and all(key in element and element[key] == value
                                       for key, value in attrs.items())]


root = Path(__file__).resolve().parents[1]
page = ReleasePage()
page.feed((root / 'index.html').read_text(encoding='utf-8'))

site_url = 'https://duanjuju.github.io/WLaiRelease/'
card_path = 'assets/wlai-share-card.png'
assert len(page.matching('link', rel='canonical', href=site_url)) == 1
assert len(page.matching('meta', property='og:url', content=site_url)) == 1
assert len(page.matching('input', id='share-url', value=site_url, readonly=None)) == 1
assert len(page.matching('meta', property='og:image', content=site_url + card_path)) == 1
assert len(page.matching('img', src=card_path)) == 1
assert len(page.matching('a', href=card_path, download='WLai-share-card.png')) == 1
assert (root / card_path).read_bytes().startswith(b'\x89PNG\r\n\x1a\n')

assert page.version.startswith('v')
release_base = f'https://github.com/duanjuju/WLaiRelease/releases/download/{page.version}/'
readme = (root / 'README.md').read_text(encoding='utf-8')
for platform, extension in (
    ('win-x64', 'exe'),
    ('mac-arm64', 'dmg'),
    ('mac-x64', 'dmg'),
):
    official_url = f'{release_base}WLai-{platform}-{page.version}.{extension}'
    for url in (official_url, f'https://ghproxy.net/{official_url}'):
        assert len(page.matching('a', href=url)) == 1, url
        assert f']({url})' in readme, url

print('Share card and versioned download links passed')
