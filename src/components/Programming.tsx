import { Code, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Programming() {
  const pythonCode = `from browser import html
from browser import document
import random

brython_div = document["brython_div"]

# 根據 href 與 content 將 html 元件中的 anchor 插入頁面
def makeLink(href, content):
    brython_div <= html.A(content, href=href)

aorb = "a"
url = "https://mde.tw/studlist/2022spring/2a.txt"
course = "cd2022"
# 從 url 讀取資料後, 以跳行符號分割資料進入數列後
# 去除數列中的第一筆與最後一筆資料後可得每位學員所填的資料
data = open(url).read().split("\\n")[1:-1]

big = []
num_github = {}
for i in data:
    stud_no, github, grp_no = i.split("\\t")
    big.append([stud_no, github, grp_no])
    if github != "":
        num_github[stud_no] = github
    else:
        num_github[stud_no] = stud_no

# 根據每一 element 的第三個 element sort
big.sort(key = lambda x: x[2])

ungrouped = []
grouped = []
for i in big:
    if i[2] == "":
        ungrouped.append(i[0])
    else:
        grouped.append([i[2], i[0]])

d = {}
# 逐一檢視 grouped 數列
for i in grouped:
    if i[0] in d:
        d[i[0]].extend(i[1:])
    else:
        d[i[0]] = i

group_member = list(d.values())

random.shuffle(ungrouped)
grp = 1
group = []
for i in group_member:
    if len(i[1:]) < 8:
        try:
            i.extend(list(ungrouped[:8-len(i[1:])]))
            ungrouped = ungrouped[8-len(i[1:]):]
        except:
            pass
    else:
        pass
    i[0] = str(grp)
    group.append(i)
    grp += 1

for i in group:
    brython_div <= "第" + str(i[0]) + "組:" + html.BR()
    grp_repo = course + aorb + "g" + str(i[0])
    for num in i[1:]:
        studhref = "https://"+ str(num_github[num]) + ".github.io/" + course
        repohref = "https://github.com/"+ str(num_github[num]) +"/"+course
        grphref = "https://"+ str(num_github[num]) + ".github.io/" + grp_repo
        grp_repohref = "https://github.com/"+ str(num_github[num]) +"/" + grp_repo
        brython_div <= "repo: "
        makeLink(repohref, str(num))
        brython_div <= " www: "
        makeLink(studhref, str(num))
        brython_div <= " " + grp_repo + "-repo: "
        makeLink(grp_repohref, str(num))
        brython_div <= " " + grp_repo + "-www: "
        makeLink(grphref, str(num))
        brython_div <= html.BR()
print("done")`;

  return (
    <section className="relative min-h-screen py-24 bg-slate-900">
      <div className="absolute inset-0 bg-blueprint-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/automatic-control"
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-cyan-400 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Automatic Control</span>
        </Link>

        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl mb-6">
            <Code size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Programming</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <p className="text-lg text-slate-300 leading-relaxed">
              Programming for automatic control systems involves developing logic and algorithms that manage industrial processes. From PLC ladder logic to sophisticated automation scripts, programming enables precise control, error handling, and system optimization for reliable manufacturing operations.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Student List Creation</h2>
              <p className="text-slate-300 mb-6">
                This Python program demonstrates programmatic creation and organization of student groups from course data:
              </p>
              <div className="bg-slate-900/70 rounded-lg p-6 mb-6 overflow-x-auto">
                <pre className="text-sm text-slate-300 font-mono leading-relaxed">
                  <code>{pythonCode}</code>
                </pre>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                This script reads student data from a remote file, parses student numbers and GitHub accounts, organizes them into groups based on specified criteria, and generates links to their repositories and project pages.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Result</h2>
              <div className="bg-slate-900/50 rounded-lg p-6 overflow-hidden">
                <img
                  src="/images/img28.png"
                  alt="Programming Result"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Key Programming Concepts</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Data Processing</h4>
                    <p className="text-slate-400 text-sm">Reading, parsing, and organizing structured data from external sources for automated workflows.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Algorithm Design</h4>
                    <p className="text-slate-400 text-sm">Implementing sorting, filtering, and distribution algorithms to organize complex datasets efficiently.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Dynamic Content Generation</h4>
                    <p className="text-slate-400 text-sm">Creating HTML elements and links dynamically based on processed data and business logic.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
