"""Turns the screens drawn on the design canvas (design/boards/*.html) into React components (src/screens/*.jsx).

Every screen is an absolutely positioned 390 px wide layout. The generator:
  - converts the markup to JSX (style strings become objects, SVG attributes become camelCase),
  - marks what can be tapped with data-go="<target>" using the rules in NAV below,
  - splits off the status bar and the bottom bar (tab bar or main button) of tall screens,
    so the prototype can keep them in place while the rest of the screen scrolls.

Run:  python3 tools/gen.py
"""
import html
import json
import os
import re
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOARDS = os.path.join(ROOT, 'design', 'boards')
OUT = os.path.join(ROOT, 'src', 'generated')
IMAGES = json.load(open(os.path.join(ROOT, 'design', 'images.json')))

# Targets: a screen name, or a name the app resolves from its state:
#   @back  previous screen      @home  home for the current purchase state
#   @up  from a lesson: the quiz result it was opened from, or the course
#   @course  course page (free or purchased)    @ach  achievements    @live  Live    @account  account
# "Screen|state" also sets the purchase state: guest, new, waiting, paid.
TABS = [('Home', '@home'), ('Achievements', '@ach'), ('Live', '@live'), ('Account', '@account')]
COURSE_TABS = [('Lessons', '@course'), ('Practice', '@practice'), ('Materials', '@materials')]
NAV = {
    'NewPhone': [('Username', 'NewUsername'), ('Sign up', 'NewCode'), ('Log in', 'NewCode'), ('Browse as guest', 'NewGuest|guest')],
    'NewUsername': [('Mobile number', 'NewPhone'), ('Sign up', 'NewStage'), ('Log in', 'NewStage'), ('Browse as guest', 'NewGuest|guest')],
    'NewCode': [('Confirm', 'NewStage'), ('Wrong number?', '@back')],
    'NewStage': [('Continue', 'NewGrade')],
    'NewGrade': [('Continue', 'NewTrack')],
    'NewTrack': [('Continue', 'NewAccount')],
    'NewAccount': [('Enter your name', 'NewAccountFilled'), ('Enter email', 'NewAccountFilled'), ("Let's go", 'NewAccountFilled')],
    'NewAccountFilled': [("Let's go", 'NewHome|new')],
    'NewGuest': [('Sign up', 'NewPhone'), ('Get the bundle', 'NewPhone'), ('*tile', '@course')],
    'NewHome': [('Get the bundle', 'BuyPlan'), ('*tile', '@course')],
    'BuyHome': [('Get the bundle', 'BuyPlan'), ('*tile', '@course')],
    'NewHomeOne': [('Continue', 'Player'), ('Upgrade', 'BuyPlan'), ('Live now', 'LiveStream'), ('*tile', 'BuyPlan'), ('*tile:Physics', 'SubjectPaidClosed')],
    'NewHomeAll': [('Continue', 'Player'), ('Live now', 'LiveStream'), ('*tile', '@course')],
    'BuyPlan': [('Continue', 'BuyCart')],
    'BuyCart': [('Send the link', 'BuyShare')],
    'BuyShare': [('Messages', 'ParentMsg|waiting'), ('WhatsApp', 'ParentMsg|waiting'), ('Copy link', 'BuyWait|waiting'), ('Mail', 'ParentMsg|waiting')],
    'BuyWait': [('Send again', 'BuyShare'), ('*tile', '@course')],
    'ParentMsg': [("Pay for Sara's lessons", 'ParentPage')],
    'ParentPage': [('Pay 29 KWD', 'ParentDone')],
    'ParentDone': [('Get the receipt', 'BuyOpen|paid')],
    'BuyOpen': [('Start', 'Player'), ('Live now', 'LiveStream'), ('*tile', '@course')],
    'Subject': COURSE_TABS + [('Watch', 'PlayerEnd'), ('Get Physics', 'BuyPlan'), ('Intro to Motion', 'PlayerEnd')],
    'SubjectClosed': COURSE_TABS + [('Watch', 'PlayerEnd'), ('Get Physics', 'BuyPlan')],
    'SubjectPaidClosed': COURSE_TABS + [('Continue lesson 7', 'Player')],
    'SubjectU2': COURSE_TABS + [('Watch', 'PlayerEnd'), ('Get Physics', 'BuyPlan')],
    'Quizzes': COURSE_TABS + [('Watch', 'PlayerEnd'), ('Start', 'QStart'), ('Get Physics', 'BuyPlan')],
    'Notes': COURSE_TABS + [('Watch', 'PlayerEnd'), ('Get Physics', 'BuyPlan')],
    'PlayerEnd': [('Get the bundle', 'BuyPlan'), ('Only Physics', 'BuyPlan')],
    'SubjectPaid': COURSE_TABS + [('Continue lesson 7', 'Player'), ('Continue', 'Player')],
    'Papers': COURSE_TABS + [('Continue lesson 7', 'Player'), ('Start', 'QStart'), ('Retry', 'QStart')],
    'Solutions': COURSE_TABS + [('Continue lesson 7', 'Player')],
    'Player': [('Ask a Teacher', 'Ask'), ('Start quiz', 'QStart')],
    'Ask': [('Type your question', 'AskNew')],
    'QSkip': [('Second law of motion', 'Q'), ('Skip', 'QRight')],
    'Q': [('Check answer', 'QWrong'), ('Skip', 'QRight')],
    'QWrong': [('Next question', 'QRight')],
    'QRight': [('See the result', 'Score')],
    'Score': [('Review answers', 'Review'), ('Try again', 'QSkip'), ("Newton's Laws", 'Player')],
    'ScoreLow': [('Review answers', 'Review'), ('Try again', 'QSkip'), ("Newton's Laws", 'Player'), ('Forces', 'Player')],
    'Review': [('All · 5', 'ReviewAll'), ('Next lesson', 'Player')],
    'ReviewAll': [('Wrong · 1', 'Review'), ('Next lesson', 'Player')],
    'AchStart': [('Watch the lesson', 'Player')],
    'LiveFree': [('Join now', 'LiveStream')],
    'LiveStream': [('Leave the live', '@live')],
    'LiveRequest': [('Send request', 'LivePrivate')],
    'LivePrivate': [('New request', 'LiveRequest'), ('Book again', 'LiveRequest')],
    'Account': [('Log out', 'NewPhone|guest')],
}
# Icon buttons in the header: back on the right (Arabic layout), close on the left.
CLOSE = {'QSkip': 'Exit', 'Q': 'Exit', 'QWrong': 'Exit', 'QRight': 'Exit', 'Score': 'Player', 'ScoreLow': 'Player',
         'Review': 'Score', 'ReviewAll': 'Score'}
BACK = {'NewCode': '@back', 'NewStage': '@back', 'NewGrade': '@back', 'NewTrack': '@back', 'NewAccount': '@back',
        'NewAccountFilled': '@back', 'BuyCart': '@back', 'Subject': '@home', 'SubjectClosed': '@home', 'SubjectPaidClosed': '@home', 'SubjectU2': '@home', 'Quizzes': '@home', 'Notes': '@home', 'SubjectPaid': '@home',
        'Papers': '@home', 'Solutions': '@home', 'Player': '@up', 'QStart': '@course', 'PlayerEnd': '@course', 'Ask': 'Player',
        'AskNew': 'Player', 'AskSent': 'Player', 'BuyPlan': '@home', 'LiveRequest': '@live', 'LivePrivate': '@live', 'LiveStream': '@live'}
# Links already drawn on the canvas that lead to old draft screens.
REMAP = {'PlanSubject': 'BuyPlan', 'BuyCart': 'BuyPlan', 'Subject': 'SubjectClosed', 'SubjectPaid': 'SubjectPaidClosed'}

VOID = {'img', 'input', 'br', 'hr', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'stop'}


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent, self.kids = tag, dict(attrs), parent, []

    def text(self):
        return ''.join(k if isinstance(k, str) else k.text() for k in self.kids)

    def own_text(self):
        return re.sub(r'\s+', ' ', ''.join(k for k in self.kids if isinstance(k, str))).strip()

    def px(self, key):
        m = re.search(r'(?:^|;)\s*' + key + r':\s*(-?[\d.]+)px', self.attrs.get('style', ''))
        return float(m.group(1)) if m else None

    def walk(self):
        yield self
        for k in self.kids:
            if isinstance(k, Node):
                yield from k.walk()


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('root', {}, None)
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.kids.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.cur.kids.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        n = self.cur
        while n.tag != tag and n.parent:
            n = n.parent
        self.cur = n.parent or self.root

    def handle_data(self, data):
        if data.strip():
            self.cur.kids.append(data)


def parse(name):
    t = Tree()
    t.feed(open(os.path.join(BOARDS, name + '.html'), encoding='utf-8').read())
    screen = next(k for k in t.root.kids if isinstance(k, Node))
    return screen


def is_box(n):
    s = n.attrs.get('style', '')
    return n.tag == 'a' or 'background' in s or 'border:' in s or 'border-radius' in s


def height(n):
    return n.px('height') or 0


def mark(screen, name):
    """Sets data-go on what each rule points to."""
    rules = NAV.get(name, [])
    texts = {r[0] for r in rules if not r[0].startswith('*')}
    nodes = list(screen.walk())
    for n in nodes:  # links drawn on the canvas
        href = n.attrs.pop('href', None)
        if href and href.endswith('.dc.html'):
            to = href[:-8]
            to = REMAP.get(to, to)
            if to != name and to != COLLAPSED.get(name):
                n.attrs['data-go'] = to
    for rule in rules:
        text, to = rule[0], rule[1]
        nth = rule[2] if len(rule) > 2 else 0
        if text.startswith('*tile'):  # subject tiles of the home grid
            only = text.split(':')[1] if ':' in text else None
            for n in nodes:
                if n.tag == 'a' and n.px('width') and 160 < n.px('width') < 180 and (only is None or only == n.text().strip()):
                    n.attrs['data-go'] = to
            continue
        hits = [n for n in nodes if n.own_text() == text]
        if len(hits) <= nth:
            raise SystemExit(f'{name}: no "{text}" (#{nth})')
        n = hits[nth]
        best = n
        p = n.parent
        while p is not None and p is not screen:
            others = texts - {text}
            if any(o in re.sub(r'\s+', ' ', p.text()) for o in others) or height(p) > 140:
                break
            if is_box(p):
                best = p
            p = p.parent
        best.attrs['data-go'] = to
    tile = 0
    for n in nodes:  # marks for motion: tiles rise one after another, cards give under a finger
        if n.tag == 'a' and n.px('width') and 160 < n.px('width') < 180 and height(n) > 160:
            n.attrs['data-tile'] = str(tile)
            n.attrs['style'] += f'; --i: {min(tile, 5)}'
            tile += 1
        elif n.attrs.get('data-go') and height(n) >= 60 and is_box(n):
            n.attrs['data-card'] = ''
    if name in BACK or name in CLOSE:
        for n in screen.kids:
            if isinstance(n, Node) and n.tag == 'svg' and 55 <= (n.px('top') or 0) <= 80 and not n.text().strip():
                left = n.px('left')
                to = BACK.get(name) if left >= 330 else CLOSE.get(name) if left <= 40 else None
                if to:
                    n.attrs['data-go'] = to
                    n.attrs['data-hot'] = ''


ATTR = {'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'xlink:href': 'xlinkHref', 'viewbox': 'viewBox'}


def jsx_style(s):
    out = []
    for part in re.split(r';(?![^(]*\))', s):
        if ':' not in part:
            continue
        k, v = part.split(':', 1)
        k, v = k.strip(), v.strip()
        if k.startswith('--'):
            key = json.dumps(k)
        else:
            key = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), k)
        out.append(f'{key}: {json.dumps(v)}')
    return '{{' + ', '.join(out) + '}}'


def jsx_attr(k, v):
    if k == 'style':
        return 'style=' + jsx_style(v)
    if k.startswith('data-') or k.startswith('aria-'):
        return f'{k}={json.dumps(v)}' if v else k
    k = ATTR.get(k, re.sub(r'[-:]([a-z])', lambda m: m.group(1).upper(), k))
    if k == 'src' and v.startswith('/_blob/'):
        v = 'img/' + IMAGES[v.split('/')[-1]] + '.webp'
    return f'{k}={json.dumps(v)}'


def jsx(n, depth):
    if isinstance(n, str):
        t = html.escape(re.sub(r'\s+', ' ', n), quote=False).replace('{', '&#123;').replace('}', '&#125;')
        return '  ' * depth + t
    tag = 'a' if n.tag == 'a' else n.tag
    attrs = ' '.join(jsx_attr(k, v) for k, v in n.attrs.items() if v is not None)
    head = f'<{"div" if tag == "a" else tag}{" " + attrs if attrs else ""}'
    kids = [k for k in n.kids]
    if not kids:
        return '  ' * depth + head + ' />'
    if all(isinstance(k, str) for k in kids):
        return '  ' * depth + head + '>' + jsx(''.join(kids), 0).strip() + f'</{"div" if tag == "a" else tag}>'
    return '  ' * depth + head + '>\n' + '\n'.join(jsx(k, depth + 1) for k in kids) + '\n' + '  ' * depth + f'</{"div" if tag == "a" else tag}>'


def split(screen):
    """Top-level parts: the status bar, the bottom bar of a tall screen, and the rest."""
    h = screen.px('height')
    top, bottom, body = [], [], []
    # a tall screen keeps its header in place down to the divider line under it
    lines = [n.px('top') for n in screen.kids if isinstance(n, Node) and (n.px('height') or 9) <= 1.5
             and (n.px('width') or 0) >= 380 and 60 < (n.px('top') or 0) < 200]
    head = lines[0] + 1 if h > 844 and lines else 54
    for n in screen.kids:
        if not isinstance(n, Node):
            continue
        t, hh = n.px('top') or 0, height(n)
        if head > 54 and t + (hh or 0) <= head:
            top.append(n)
        elif t < 54 and (hh or 0) < 40 and not n.attrs.get('data-go'):
            top.append(n)
        elif h > 844 and t >= h - 120 and (t + hh >= h - 30 or n.text().strip() in ('Account Live Achievements Home',)):
            bottom.append(n)
        else:
            body.append(n)
    return h, head, top, bottom, body


# The header, the tabs and the bottom bar of a course are components (src/screens/Course.tsx).
# From these boards only the part under the tabs is used: everything below this line.
# Player also exports what is above its tabs: Head, the title, and Video.
TAB_CONTENT = {'Papers': 368, 'Solutions': 368, 'Quizzes': 348, 'Notes': 348, 'Player': 404}

# A sheet drawn over another screen: only the sheet itself is used, its close button goes back.
SHEETS = {'BuyShare'}
# Drawn on the canvas, shown by a component: the payment notice slides over the screen (src/ds/Notice.tsx).
DROP = {'BuyOpen': 'Payment received'}

# Course pages open with every unit collapsed: SubjectClosed and SubjectPaidClosed are made from the
# expanded screens by taking out the lesson panel of unit 1. A tap on a unit header opens or closes it.
COLLAPSED = {'SubjectClosed': 'Subject', 'SubjectPaidClosed': 'SubjectPaid'}
UNITS = ('Motion & forces', 'Work & energy', 'Waves & sound')
HEADS = {
    'SubjectClosed': {'Motion & forces': 'Subject', 'Work & energy': 'SubjectU2'},
    'Subject': {'Motion & forces': 'SubjectClosed', 'Work & energy': 'SubjectU2'},
    'SubjectU2': {'Motion & forces': 'Subject', 'Work & energy': 'SubjectClosed'},
    'SubjectPaidClosed': {'Motion & forces': 'SubjectPaid'},
    'SubjectPaid': {'Motion & forces': 'SubjectPaidClosed'},
}


def setpx(n, key, v):
    n.attrs['style'] = re.sub(r'((?:^|;)\s*' + key + r':\s*)-?[\d.]+px', lambda m: m.group(1) + f'{v:g}px', n.attrs['style'], count=1)


def unit_card(screen):
    return next(n for n in screen.kids if isinstance(n, Node) and UNITS[0] in n.text() and UNITS[2] in n.text())


def collapse(screen):
    import copy
    card = unit_card(screen)
    panel = next(n for n in card.kids if isinstance(n, Node) and (n.px('height') or 0) > 300)
    cut = panel.px('height')
    card.kids.remove(panel)
    shift = lambda n, d: setpx(n, 'top', n.px('top') - d)
    for n in card.kids:
        if isinstance(n, Node) and n.px('top') > panel.px('top'):
            shift(n, cut)
    # unit 1 gets the closed chevron of unit 2, and a divider under it like the others
    svgs = [n for n in card.kids if isinstance(n, Node) and n.tag == 'svg']
    down = copy.deepcopy(svgs[1])
    setpx(down, 'top', svgs[0].px('top'))
    card.kids[card.kids.index(svgs[0])] = down
    line = next(n for n in card.kids if isinstance(n, Node) and n.px('height') == 1)
    sep = copy.deepcopy(line)
    setpx(sep, 'top', 76)
    card.kids.append(sep)
    setpx(card, 'height', card.px('height') - cut)
    for n in screen.kids:
        if isinstance(n, Node) and n is not card and (n.px('top') or 0) > card.px('top'):
            shift(n, cut)
    setpx(screen, 'height', screen.px('height') - cut)


def heads(screen, name):
    card = unit_card(screen)
    for n in list(card.kids):
        if isinstance(n, Node) and n.own_text() in HEADS.get(name, {}):
            y = n.px('top') - 16.5
            card.kids.append(Node('div', {'data-go': HEADS[name][n.own_text()], 'style': f'position: absolute; left: 0px; top: {y:g}px; width: 100%; height: 76px'}, card))


def build(name):
    screen = parse(COLLAPSED.get(name, name))
    if name in COLLAPSED:
        collapse(screen)
    if name in DROP:
        screen.kids = [n for n in screen.kids if not (isinstance(n, Node) and DROP[name] in n.text())]
    mark(screen, name)
    if name in HEADS:
        heads(screen, name)
    h, head, top, bottom, body = split(screen)
    if name in SHEETS:
        at = next(i for i, n in enumerate(body) if (n.px('left'), n.px('top'), height(n)) == (0, 0, h)) + 1  # after the dimming
        body = body[at:]
        body[0].kids[0].attrs['data-go'] = '@back'
    if name in TAB_CONTENT:
        above = [n for n in body if (n.px('top') or 0) < TAB_CONTENT[name] - 48]
        body = [n for n in body if (n.px('top') or 0) > TAB_CONTENT[name]]
    # tab bar: four labels at the bottom of the screen
    tb = [n for n in screen.kids if isinstance(n, Node) and (n.px('top') or 0) >= h - 100 and 'Achievements' in n.text() and 'Home' in n.text()]
    for bar in tb:
        for n in bar.walk():
            for text, to in TABS:
                if n.own_text() == text:
                    # the label and its icon sit in one cell: mark the cell
                    cell = n.parent if n.parent is not bar else n
                    cell.attrs['data-go'] = to
    bg = re.search(r'background:\s*([^;]+)', screen.attrs.get('style', '')).group(1)
    layer = lambda nodes, d: '\n'.join(jsx(n, d) for n in nodes)
    src = (f'// Generated by tools/gen.py from design/boards/{COLLAPSED.get(name, name)}.html. Do not edit by hand.\n'
           f'export const meta = {{ height: {int(h)}, header: {head:g}, background: {json.dumps(bg)} }}\n\n'
           f'export function Body() {{\n  return (\n    <>\n{layer(body, 3)}\n    </>\n  )\n}}\n\n'
           f'export function Top() {{\n  return (\n    <>\n{layer(top, 3)}\n    </>\n  )\n}}\n\n'
           f'export function Bottom() {{\n  return (\n    <>\n{layer(bottom, 3) if bottom else ""}\n    </>\n  )\n}}\n')
    if name == 'Player':
        for part, nodes in (('Head', [n for n in above if n.px('top') < 120]), ('Video', [n for n in above if n.px('top') >= 120])):
            src += f'\nexport function {part}() {{\n  return (\n    <>\n{layer(nodes, 3)}\n    </>\n  )\n}}\n'
    open(os.path.join(OUT, name + '.jsx'), 'w', encoding='utf-8').write(src)
    return h


if __name__ == '__main__':
    names = sorted([f[:-5] for f in os.listdir(BOARDS) if f.endswith('.html')] + list(COLLAPSED))
    for n in NAV:
        assert n in names, n
    os.makedirs(OUT, exist_ok=True)
    idx = ['// Generated by tools/gen.py. Do not edit by hand.']
    for n in names:
        build(n)
        idx.append(f'import * as {n} from "./{n}.jsx"')
    idx.append('export default { ' + ', '.join(names) + ' }')
    open(os.path.join(OUT, 'index.js'), 'w').write('\n'.join(idx) + '\n')
    print(len(names), 'screens')
