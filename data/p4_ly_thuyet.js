window.CURRENT_QUESTIONS = [
  {
    "n": 1,
    "t": "Cho dòng chảy đều trong ống nằm ngang. Tìm câu sai",
    "i": [],
    "o": [
      "Lưu lượng dọc ống không đổi",
      "Áp suất dọc ống không đổi",
      "Vận tốc dọc ống không đổi",
      "Độ dốc thủy lực dọc ống không đổi"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án A đúng vì trong dòng chảy đều, lưu lượng qua mọi mặt cắt là không đổi.",
      "Đáp án B sai vì trong dòng chảy đều trong ống nằm ngang, tổn thất năng lượng dẫn đến áp suất giảm dần dọc theo chiều chuyển động chứ không không đổi.",
      "Đáp án C đúng vì đối với ống có tiết diện không đổi, vận tốc trung bình dọc ống là hằng số.",
      "Đáp án D đúng vì độ dốc thủy lực đặc trưng cho tổn thất cột nước trên một đơn vị chiều dài ống, là hằng số trong dòng chảy đều."
    ]
  },
  {
    "n": 2,
    "t": "Hệ số Darcy $\\lambda$ đối với dòng chảy tầng (trong công thức Darcy) được tính theo công thức sau (với $Re$ – số Reynolds):",
    "i": [],
    "o": [
      "$\\lambda\\  = \\ \\frac{32}{Re}$",
      "$\\lambda\\  = \\ \\frac{0,3164}{Re^{0,25}}$",
      "$\\lambda\\  = \\ \\frac{64}{Re}$",
      "$\\lambda\\  = \\ \\frac{Re}{32}$"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì đây là biểu thức không chính xác cho hệ số sức cản ma sát.",
      "Đáp án B sai vì đây là công thức Blasius áp dụng cho dòng chảy rối ở vùng nhám thủy lực trung bình.",
      "Đáp án C đúng vì theo định luật Poiseuille, hệ số ma sát dọc đường trong dòng chảy tầng được tính bằng $\\lambda = \\frac{64}{Re}$.",
      "Đáp án D sai vì mẫu số phải là số Reynolds $Re$ để đảm bảo tính chất của dòng chảy tầng."
    ]
  },
  {
    "n": 3,
    "t": "Trong dòng chảy tầng có áp trong ống trụ tròn, mối liên hệ giữa vận tốc trung bình mặt cắt $v$ với vận tốc cực đại $u_{\\text{max}}$ :",
    "i": [],
    "o": [
      "$v\\  = \\ \\frac{u_{\\text{max}}}{3}$",
      "$v\\  = \\ \\frac{u_{\\text{max}}}{2}$",
      "$v\\  = \\ \\frac{2u_{\\text{max}}}{3}$",
      "$v\\  = \\ \\frac{3u_{\\text{max}}}{4}$"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án A sai vì tỷ lệ này không đúng trong ống trụ tròn.",
      "Đáp án B đúng vì trong dòng chảy tầng ổn định trong ống tròn, phân bố vận tốc có dạng parabol, dẫn đến vận tốc trung bình đúng bằng một nửa vận tốc cực đại $v = \\frac{u_{\\text{max}}}{2}$.",
      "Đáp án C sai vì đây là tỷ lệ thuộc về dòng chảy giữa hai bản phẳng song song.",
      "Đáp án D sai vì đây không phải là tỷ lệ chuẩn trong ống tròn."
    ]
  },
  {
    "n": 4,
    "t": "Tổn thất thủy lực cục bộ tại chỗ ống mở rộng đột ngột $h_{đm}$ từ đoạn ống có tiết diện ngang $S_{1}$ vào bể có tiết diện ngang $S_{2}$ (với $S_{2}\\  \\gg \\ S_{1}$) bằng:<br>(với $v_{1}$ – vận tốc dòng chảy trong ống có tiết diện $S_{1}$ ; $g$ – gia tốc trọng trường)",
    "i": [],
    "o": [
      "$\\frac{v_{1}^{2}}{2g}$",
      "$\\frac{v_{1}^{2}}{g}$",
      "$2\\frac{v_{1}^{2}}{g}$",
      "$\\frac{v_{1}^{2}}{4g}$"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng vì khi dòng chảy từ ống nhỏ ra bể lớn ($S_2 \\gg S_1$), toàn bộ động năng mặt cắt được tiêu hao hoàn toàn, công thức Borda cho tổn thất là $h_{đm} = \\frac{v_1^2}{2g}$.",
      "Đáp án B sai vì thiếu hệ số $\\frac{1}{2}$ trong biểu thức động năng.",
      "Đáp án C sai vì giá trị này lớn hơn thực tế tổn thất đột mở.",
      "Đáp án D sai vì mẫu số chứa hằng số sai."
    ]
  },
  {
    "n": 5,
    "t": "Lưu lượng lớn nhất của dòng chảy tầng có áp giữa hai vách trụ tròn lệch tâm $Q_{\\text{max}}$ và lưu lượng của dòng chảy tầng có áp giữa hai vách trụ tròn đồng tâm $Q_{0}$ có mối quan hệ:",
    "i": [],
    "o": [
      "$Q_{\\text{max}}\\  = \\ 2,5Q_{0}$",
      "$Q_{\\text{max}}\\  = \\ 1,5Q_{0}$",
      "$Q_{\\text{max}}\\  = \\ 2,0Q_{0}$",
      "$Q_{\\text{max}}\\  = \\ 3,0Q_{0}$"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng theo lý thuyết thủy lực về dòng chảy tầng qua khe hẹp đồng tâm và lệch tâm hoàn toàn.",
      "Đáp án B sai vì độ tăng lưu lượng do lệch tâm lớn hơn giá trị này.",
      "Đáp án C sai vì hệ số tỷ lệ thực tế là 2,5.",
      "Đáp án D sai vì giá trị này vượt quá kết quả tính toán chính xác."
    ]
  },
  {
    "n": 6,
    "t": "Độ chênh áp trong dòng chảy tầng có áp trong ống trụ tròn nằm ngang:",
    "i": [],
    "o": [
      "Tỷ lệ nghịch với đường kính ống mũ bốn",
      "Tỷ lệ thuận với bình phương đường kính ống",
      "Tỷ lệ thuận với đường kính ống mũ bốn",
      "Tỷ lệ nghịch với bình phương đường kính ống"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng vì theo định luật Hagen-Poiseuille, độ chênh áp $\\Delta p = \\frac{32 \\mu l v}{d^2}$ hoặc biểu diễn qua lưu lượng sẽ tỷ lệ nghịch với $d^4$.",
      "Đáp án B sai vì áp suất không tỷ lệ thuận với bình phương đường kính.",
      "Đáp án C sai vì độ chênh áp giảm khi đường kính tăng.",
      "Đáp án D sai vì bậc của đường kính trong quan hệ này là bậc bốn."
    ]
  },
  {
    "n": 7,
    "t": "Trong dòng chảy tầng có áp trong khe hẹp giữa hai bản phẳng song song đứng yên, mối liên hệ giữa vận tốc trung bình mặt cắt $v$ với vận tốc cực đại $u_{\\text{max}}$ :",
    "i": [],
    "o": [
      "$v\\  = \\ \\frac{u_{\\text{max}}}{3}$",
      "$v\\  = \\ \\frac{2u_{\\text{max}}}{3}$",
      "$v\\  = \\ \\frac{3u_{\\text{max}}}{4}$",
      "$v\\  = \\ \\frac{u_{\\text{max}}}{2}$"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án A sai vì không đúng với hình dạng khe hẹp bản phẳng.",
      "Đáp án B đúng vì trong dòng chảy tầng giữa hai bản phẳng song song, phân bố vận tốc là parabol nên vận tốc trung bình bằng hai phần ba vận tốc cực đại $v = \\frac{2u_{\\text{max}}}{3}$.",
      "Đáp án C sai vì giá trị này không khớp với kết quả tích phân vận tốc.",
      "Đáp án D sai vì tỷ lệ này áp dụng cho ống tròn chứ không phải khe hẹp bản phẳng."
    ]
  },
  {
    "n": 8,
    "t": "Tìm câu đúng: Tổn thất cục bộ đột mở là $h_{c}\\  = \\ \\zeta\\ \\frac{v_{1}^{2}}{2g}$ ; trong đó $\\zeta$ là:",
    "i": [
      "img/p4_lt_qunknown.webp"
    ],
    "o": [
      "$(1 - \\omega/\\Omega)^{2}$",
      "Khác",
      "0,5",
      "$(\\omega/\\Omega - 1)^{2}$"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng vì theo hình vẽ và lý thuyết về dòng chảy đột mở từ diện tích $\\omega$ sang diện tích lớn hơn $\\Omega$, hệ số tổn thất cục bộ là $\\zeta = (1 - \\omega/\\Omega)^2$.",
      "Đáp án B sai vì đáp án A đã biểu diễn chính xác dạng tổng quát.",
      "Đáp án C sai vì 0,5 chỉ là trường hợp riêng của ống vào thành nhọn.",
      "Đáp án D sai vì thứ tự trong ngoặc có thể dẫn đến sai dấu nếu tỷ lệ diện tích đảo ngược, nhưng dạng chuẩn theo hình là $(1 - \\omega/\\Omega)^2$."
    ]
  },
  {
    "n": 9,
    "t": "Vận tốc trung bình mặt cắt trong dòng chảy tầng có áp trong khe hẹp giữa hai bản phẳng song song đứng yên:",
    "i": [],
    "o": [
      "Tỷ lệ thuận với lập phương khoảng cách giữa hai bản phẳng",
      "Tỷ lệ thuận với bình phương khoảng cách giữa hai bản phẳng",
      "Tỷ lệ nghịch với bình phương khoảng cách giữa hai bản phẳng",
      "Tỷ lệ nghịch với lập phương khoảng cách giữa hai bản phẳng"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án A sai vì vận tốc không tỷ lệ với lập phương khoảng cách.",
      "Đáp án B đúng vì vận tốc trung bình trong khe hẹp giữa hai bản phẳng tỷ lệ thuận với bình phương khoảng cách giữa hai bản do nghiệm chính xác của phương trình Navier-Stokes.",
      "Đáp án C sai vì vận tốc tăng khi khoảng cách khe hẹp tăng.",
      "Đáp án D sai vì quan hệ phụ thuộc là tỷ lệ thuận với bình phương khoảng cách."
    ]
  },
  {
    "n": 10,
    "t": "Dòng chất lỏng chảy đầy trong ống tròn có số Reynolds $Re\\  = \\ 1500$ là:",
    "i": [],
    "o": [
      "Chưa xác định được tráng thái chảy",
      "Dòng chảy rối",
      "Dòng chảy quá độ",
      "Dòng chảy tầng"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A sai vì giá trị $Re = 1500$ nằm hoàn toàn trong miền xác định được trạng thái.",
      "Đáp án B sai vì dòng chảy rối xảy ra khi $Re$ lớn hơn giới hạn trên (thường là 2300 hoặc 4000).",
      "Đáp án C sai vì miền quá độ nằm trong khoảng từ 2000 đến 2300 - 4000.",
      "Đáp án D đúng vì với số Reynolds $Re = 1500 < 2300$, dòng chảy trong ống tròn chắc chắn ở trạng thái chảy tầng."
    ]
  },
  {
    "n": 11,
    "t": "Cho công thức tính tổn thất dọc đường trong dòng đều $h_{d}\\  = \\ \\lambda\\ \\frac{l}{d}\\ \\frac{v^{2}}{2g}$ . Tìm câu sai trong các khẳng định sau",
    "i": [],
    "o": [
      "$v$- vận tốc trung bình",
      "$d = 4R$; $R$- bán kính thủy lực;",
      "Khác",
      "$\\lambda = \\text{const}$- hệ số ma sát."
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Khẳng định A đúng vì $v$ trong công thức tổn thất dọc đường là vận tốc trung bình của dòng chảy qua mặt cắt ướt.",
      "Khẳng định B đúng vì trong ống không tròn, đường kính thủy lực tương đương được tính bằng $d = 4R$.",
      "Khẳng định C sai vì đã có các khẳng định khác mô tả đúng công thức, do đó đáp án D mới là câu sai cần tìm.",
      "Khẳng định D là câu sai vì hệ số ma sát $\\lambda$ không phải lúc nào cũng là hằng số mà phụ thuộc vào số Reynolds và độ nhám thành ống."
    ]
  },
  {
    "n": 12,
    "t": "Dòng chảy trong một kênh hình chữ nhật có bề rộng đáy $b$ và chiều sâu cột nước là $h$. Bán kính thủy lực là $R$ là:",
    "i": [
      "img/p4_lt_qunknown_2.webp"
    ],
    "o": [
      "Không đủ số liệu tính.",
      "$R\\  = \\ \\frac{bh}{2(b\\  + \\ h)}$",
      "$R\\  = \\ \\frac{bh}{b\\  + \\ 2h}$",
      "$R\\  = \\ \\frac{bh}{(b\\  + \\ h)}$"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì kênh hình chữ nhật đã cho đầy đủ kích thước bề rộng $b$ và chiều sâu $h$ để tính toán.",
      "Đáp án B sai vì công thức này chia cho $2(b + h)$ không đúng với định nghĩa diện tích chia chu vi ướt của kênh hở.",
      "Đáp án C đúng vì diện tích mặt cắt ướt là $\\omega = bh$ và chu vi ướt là $\\chi = b + 2h$, nên bán kính thủy lực là $R = \\frac{bh}{b + 2h}$.",
      "Đáp án D sai vì mẫu số thiếu hệ số $2$ trước chiều sâu $h$ của chu vi ướt."
    ]
  },
  {
    "n": 13,
    "t": "Lưu lượng của dòng chảy tầng có áp giữa hai vách trụ tròn đồng tâm:",
    "i": [],
    "o": [
      "Tỷ lệ thuận với lập phương khoảng cách giữa hai vách trụ tròn",
      "Tỷ lệ nghịch với bình phương khoảng cách giữa hai vách trụ tròn",
      "Tỷ lệ nghịch với khoảng cách giữa hai vách trụ tròn",
      "Tỷ lệ thuận với bình phương khoảng cách giữa hai vách trụ tròn"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng vì lưu lượng dòng chảy tầng giữa hai vách trụ tròn tỷ lệ thuận với lập phương khoảng cách giữa hai vách theo lý thuyết chuyển động khe hẹp.",
      "Đáp án B sai vì lưu lượng tỷ lệ thuận chứ không tỷ lệ nghịch với khoảng cách giữa hai vách trụ.",
      "Đáp án C sai vì bậc của khoảng cách trong quy luật dòng chảy tầng qua khe hẹp là bậc ba chứ không phải bậc nhất.",
      "Đáp án D sai vì số mũ chính xác của khoảng cách giữa hai vách trụ là bậc ba, không phải bình phương."
    ]
  },
  {
    "n": 14,
    "t": "Bán kính thủy lực $R_{h}$ bằng :",
    "i": [],
    "o": [
      "$a/4$ trong trường hợp dòng chảy có áp trong ống vuông có cạnh là $a$",
      "Diện tích mặt cắt ướt chia chu vi ướt",
      "$d/4$ trong trường hợp dòng chảy có áp trong ống tròn",
      "Các đáp án kia đều đúng"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A đúng vì với ống vuông cạnh $a$, diện tích là $a^2$, chu vi ướt là $4a$, suy ra $R_h = a/4$.",
      "Đáp án B đúng vì đây là định nghĩa tổng quát nhất của bán kính thủy lực $R_h = \\omega / \\chi$.",
      "Đáp án C đúng vì với ống tròn đường kính $d$, ta có $R_h = (\\pi d^2 / 4) / (\\pi d) = d/4$.",
      "Đáp án D đúng vì cả ba phát biểu A, B, C đều phản ánh chính xác các trường hợp tính bán kính thủy lực."
    ]
  },
  {
    "n": 15,
    "t": "Cho dòng chất lỏng chảy có áp trong ống nằm ngang. Biết dòng chảy rối thành hoàn toàn nhám. Nếu giữ nguyên chênh áp ở 2 đầu ống và độ nhám tương đối, tăng gấp đôi đường kính ống thì lưu lượng $Q$ sẽ",
    "i": [],
    "o": [
      "Tăng 16 lần",
      "Tăng 2 lần",
      "Tăng 4 lần",
      "Tăng 5,6 lần"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A sai vì trong vùng thành hoàn toàn nhám, hệ số $\\lambda$ chỉ phụ thuộc vào độ nhám tương đối chứ không đổi theo $Re$.",
      "Đáp án B sai vì lưu lượng tăng nhiều hơn do ảnh hưởng của việc mở rộng đường kính ống.",
      "Đáp án C sai vì mức độ tăng của lưu lượng $Q$ lớn hơn 4 lần khi áp dụng công thức dòng chảy rối nhám.",
      "Đáp án D đúng vì theo công thức dòng chảy rối thành nhám, khi tăng đường kính $d$ gấp đôi và giữ nguyên các yếu tố khác, lưu lượng $Q$ sẽ tăng khoảng $2^{2.5} \\approx 5,6$ lần."
    ]
  },
  {
    "n": 16,
    "t": "Hệ số tổn thất thủy lực cục bộ tại chỗ ống thu hẹp đột ngột $\\zeta_{đt}$ từ bể có tiết diện ngang $S_{1}$ sang đoạn ống có tiết diện ngang $S_{2}$ (với $S_{1}\\  \\geq \\ S_{2}$) bằng:",
    "i": [],
    "o": [
      "$1$",
      "$1,5$",
      "$0,5$",
      "$2$"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì hệ số tổn thất cục bộ khi dòng chảy từ bể vào ống không bằng $1$.",
      "Đáp án B sai vì giá trị $1,5$ không phải là hệ số tổn thất cho trường hợp dòng chảy đi từ bể lớn vào ống.",
      "Đáp án C đúng vì theo lý thuyết thủy lực, hệ số tổn thất cục bộ khi dòng chảy từ bể vào ống thu hẹp đột ngột có giá trị tiêu chuẩn bằng $0,5$.",
      "Đáp án D sai vì hệ số $2$ thường xuất hiện trong mẫu số của biểu thức động năng chứ không phải hệ số tổn thất cục bộ này."
    ]
  },
  {
    "n": 17,
    "t": "Vận tốc trung bình mặt cắt trong dòng chảy tầng có áp trong ống trụ tròn:",
    "i": [],
    "o": [
      "Tỷ lệ nghịch với bình phương đường kính ống",
      "Tỷ lệ thuận với lập phương đường kính ống",
      "Tỷ lệ thuận với bình phương đường kính ống",
      "Tỷ lệ nghịch với lập phương đường kính ống"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì vận tốc trung bình trong dòng chảy tầng ống tròn tỷ lệ thuận chứ không tỷ lệ nghịch với bình phương đường kính.",
      "Đáp án B sai vì định luật Hagen-Poiseuille chỉ ra vận tốc tỷ lệ với bình phương đường kính chứ không phải lập phương.",
      "Đáp án C đúng vì theo định luật phân phối vận tốc dòng chảy tầng trong ống tròn, vận tốc trung bình tỷ lệ thuận với bình phương đường kính ống $v \\sim d^2$.",
      "Đáp án D sai vì vận tốc tăng theo bình phương đường kính chứ không giảm theo lập phương đường kính."
    ]
  },
  {
    "n": 18,
    "t": "Dòng chất lỏng chảy đầy trong ống tròn có số Reynolds $Re\\  = \\ 7500$ là:",
    "i": [],
    "o": [
      "Dòng chảy tầng",
      "Chưa xác định được tráng thái chảy",
      "Dòng chảy rối",
      "Dòng chảy quá độ"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì trạng thái chảy tầng chỉ xảy ra khi số Reynolds nhỏ hơn giới hạn tới hạn dưới (khoảng $2000$ hoặc $2300$).",
      "Đáp án B sai vì với giá trị $Re = 7500$, trạng thái dòng chảy đã vượt qua giới hạn chuyển tiếp và hoàn toàn xác định.",
      "Đáp án C đúng vì số Reynolds $Re = 7500$ lớn hơn giới hạn chuyển tiếp ($Re > 4000$), do đó dòng chảy là dòng chảy rối.",
      "Đáp án D sai vì vùng quá độ thường nằm trong khoảng từ $2300$ đến $4000$, còn $7500$ đã nằm sâu trong vùng chảy rối."
    ]
  },
  {
    "n": 19,
    "t": "Biểu thức nào sau đây là công thức Darcy:<br>(với $h_{d}$ - tổn thất dọc đường; $\\lambda$ – hệ số Darcy; $d$ – đường kính trong của ống;<br>$L$ – chiều dài đoạn ống tính tổn thất; $v$ – vận tốc dòng chảy trong ống; $g$ – gia tốc trọng trường)",
    "i": [],
    "o": [
      "$h_{d}\\  = \\ \\lambda\\ \\frac{L}{d}\\  \\cdot \\ \\frac{v^{2}}{2g}$",
      "$h_{d}\\  = \\ \\lambda\\ \\frac{d}{L}\\  \\cdot \\ \\frac{v^{2}}{2g}$",
      "$h_{d}\\  = \\ \\lambda\\ \\frac{L}{d}\\  \\cdot \\ \\frac{g}{2v^{2}}$",
      "$h_{d}\\  = \\ \\lambda\\ \\frac{d}{L}\\  \\cdot \\ \\frac{g}{2v^{2}}$"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng vì công thức Darcy-Weisbach tính tổn thất dọc đường chuẩn xác là $h_d = \\lambda \\frac{L}{d} \\frac{v^2}{2g}$.",
      "Đáp án B sai vì tỷ số chiều dài và đường kính bị nghịch đảo thành $d/L$.",
      "Đáp án C sai vì số hạng vận tốc và gia tốc trọng trường bị đảo ngược thành phân thức $g / (2v^2)$.",
      "Đáp án D sai vì cả cấu trúc hình học lẫn số hạng động năng đều bị viết sai vị trí."
    ]
  },
  {
    "n": 20,
    "t": "Công thức tổng quát để tính tổn thất thủy lực cục bộ $h_{c}$:<br>(với $\\zeta$ – hệ số tổn thất cục bộ; $d$ – đường kính trong của ống;<br>$v$ – vận tốc dòng chảy trong ống; $g$ – gia tốc trọng trường)",
    "i": [],
    "o": [
      "$h_{c}\\  = \\ \\zeta\\ \\frac{v^{2}}{2g}$",
      "$h_{c}\\  = \\ \\zeta\\ \\frac{2v^{2}}{g}$",
      "$h_{c}\\  = \\ \\zeta\\ \\frac{v^{2}}{2.g.d}$",
      "$h_{c}\\  = \\ \\zeta\\ \\frac{2.g.d}{v^{2}}$"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng vì công thức tổng quát tính tổn thất thủy lực cục bộ là $h_c = \\zeta \\frac{v^2}{2g}$.",
      "Đáp án B sai vì vị trí của gia tốc trọng trường và vận tốc bị đảo ngược sai lệch.",
      "Đáp án C sai vì có thêm đường kính $d$ ở dưới mẫu số, vốn chỉ xuất hiện trong công thức tổn thất dọc đường.",
      "Đáp án D sai vì biểu thức này hoàn toàn sai về mặt nguyên lý thứ nguyên của tổn thất cột nước."
    ]
  },
  {
    "n": 21,
    "t": "Thành trơn thủy lực khi:<br>(với $\\delta_{t}$ – chiều dày của lớp chảy tầng sát thành;<br>$\\Delta$ – độ cao trung bình của các mố gồ ghề trên bề mặt thành)",
    "i": [],
    "o": [
      "$\\delta_{t}\\  &gt; \\ \\Delta$",
      "Các đáp án nêu ra đều đúng",
      "$\\delta_{t}\\  &lt; \\ \\Delta$",
      "$\\delta_{t}\\  \\cong \\ \\Delta$"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án đúng vì khi lớp chảy tầng sát thành dày hơn độ cao mố nhám $\\delta_{t} > \\Delta$, các mố nhám bị che khuất hoàn toàn.",
      "Đáp án sai vì chỉ có đáp án A là chính xác.",
      "Đáp án sai vì $\\delta_{t} < \\Delta$ ứng với trường hợp thành nhám.",
      "Đáp án sai vì trường hợp này ứng với khu vực chuyển tiếp."
    ]
  },
  {
    "n": 22,
    "t": "Hệ số Darcy $\\lambda\\  = \\ \\frac{0,3164}{Re^{0,25}}$ (dùng trong công thức Darcy) được áp dụng trong trường hợp: (với $Re$ – số Reynolds)",
    "i": [],
    "o": [
      "Chảy rối thành nhám",
      "Chảy tầng",
      "Chảy rối thành trơn",
      "Chảy rối thành không hoàn toàn nhám"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án sai vì công thức Blasius áp dụng cho thành trơn, không phải thành nhám.",
      "Đáp án sai vì dòng chảy tầng có hệ số Darcy $\\lambda = 64/Re$.",
      "Đáp án đúng vì đây là công thức thực nghiệm Blasius áp dụng cho dòng chảy rối trong ống trụ tròn ở vùng thành trơn thủy lực.",
      "Đáp án sai vì trường hợp thành không hoàn toàn nhám phụ thuộc cả vào độ nhám và số Reynolds."
    ]
  },
  {
    "n": 23,
    "t": "Biết công thức tính tổn thất dọc đường trong ống tròn đường kính $d$, độ nhám tuyệt đối $\\Delta$ là $h_{d}\\  = \\ \\lambda\\ \\frac{l}{d}\\ \\frac{v^{2}}{2g}$ . Tìm câu sai trong các khẳng định sau",
    "i": [],
    "o": [
      "Với thành trơn thủy lực, $\\lambda$ chỉ phụ thuộc Re",
      "Với thành hoàn toàn nhám, $\\lambda$ chỉ phụ thuộc Re",
      "Với thành không hoàn toàn nhám, $\\lambda$ phụ thuộc vào Re và $\\Delta/d$",
      "Ở khu bình phương sức cản, $\\lambda$ chỉ phụ thuộc vào $\\Delta/d$"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án đúng theo lý thuyết vì khi thành trơn, ảnh hưởng của độ nhám không đáng kể nên $\\lambda$ chỉ phụ thuộc vào $Re$.",
      "Đáp án đúng là câu sai vì ở vùng thành hoàn toàn nhám, hệ số $\\lambda$ chỉ phụ thuộc vào độ nhám tương đối $\\Delta/d$ và độc lập với $Re$.",
      "Đáp án đúng theo lý thuyết vì ở vùng này $\\lambda$ phụ thuộc đồng thời vào $Re$ và $\\Delta/d$.",
      "Đáp án đúng theo lý thuyết vì ở khu vực bình phương sức cản, lực cản hoàn toàn do hình dạng mố nhám."
    ]
  },
  {
    "n": 24,
    "t": "Cho dòng chất lỏng chảy tầng có áp trong ống tròn nằm ngang. Nếu tăng gấp đôi đường kính ống, giữ nguyên chênh áp ở 2 đầu ống thì lưu lượng $Q$ sẽ",
    "i": [],
    "o": [
      "Tăng 5,6 lần",
      "Tăng 4 lần",
      "Tăng 2 lần",
      "Tăng 16 lần"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án sai vì kết quả tính toán theo định luật Hagen-Poiseuille cho ra giá trị khác.",
      "Đáp án sai vì lưu lượng tăng theo lũy thừa bậc bốn của đường kính.",
      "Đáp án sai vì mức độ tăng lưu lượng lớn hơn nhiều.",
      "Đáp án đúng vì theo định luật Poiseuille lưu lượng $Q = \\frac{\\pi \\Delta p d^4}{128 \\mu l}$, khi đường kính $d$ tăng gấp đôi thì $Q$ tăng $2^4 = 16$ lần."
    ]
  },
  {
    "n": 25,
    "t": "Tổn thất thủy lực cục bộ tại chỗ ống mở rộng đột ngột $h_{\\text{đm}}$ từ đoạn ống có tiết diện ngang $S_{1}$ vào bể có tiết diện ngang $S_{2}$ (với $S_{2}\\  \\geq \\ S_{1}$) bằng: (với $v_{1}$ – vận tốc dòng chảy trong ống có tiết diện $S_{1}$ ; $g$ – gia tốc trọng trường)",
    "i": [],
    "o": [
      "$\\frac{v_{1}^{2}}{g}$",
      "$\\frac{v_{1}^{2}}{2g}$",
      "$2\\frac{v_{1}^{2}}{g}$",
      "$0,5\\frac{v_{1}^{2}}{g}$"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án sai vì hệ số tổn thất đột mở từ ống ra bể lớn là 1, dẫn đến tổn thất bằng một lần cột áp vận tốc.",
      "Đáp án đúng vì khi ống mở rộng đột ngột ra bể lớn ($S_2 \\gg S_1$), hệ số tổn thất cục bộ $\\zeta = 1$, nên $h_{\\text{đm}} = 1 \\cdot \\frac{v_1^2}{2g}$.",
      "Đáp án sai do nhầm lẫn hệ số nhân với 2.",
      "Đáp án sai do nhầm lẫn hệ số nhân với 0,5."
    ]
  },
  {
    "n": 26,
    "t": "Điền từ đúng vào chỗ trống: \"Với cùng độ dốc đáy, hệ số nhám, ..., mặt cắt lợi nhất về thủy lực là mặt cắt có lưu lượng lớn nhất.",
    "i": [],
    "o": [
      "chu vi ướt",
      "khác",
      "bán kính thủy lực",
      "diện tích mặt cắt ướt"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án sai vì chu vi ướt càng nhỏ mới là điều kiện lợi nhất.",
      "Đáp án sai vì có đáp án cụ thể trong danh sách.",
      "Đáp án sai vì bán kính thủy lực lớn nhất chứ không giữ nguyên cố định.",
      "Đáp án đúng vì theo định nghĩa, mặt cắt lợi nhất về thủy lực là khi giữ nguyên diện tích mặt cắt ướt (cùng với độ dốc đáy và hệ số nhám) thì cho lưu lượng lớn nhất."
    ]
  },
  {
    "n": 27,
    "t": "Tổn thất cột áp trong dòng chảy tầng có áp trong ống trụ tròn:",
    "i": [],
    "o": [
      "Tỷ lệ thuận với bình phương chiều dài ống",
      "Tỷ lệ nghịch với bình phương chiều dài ống",
      "Tỷ lệ nghịch với chiều dài ống",
      "Tỷ lệ thuận với chiều dài ống"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án sai vì tổn thất tỷ lệ bậc nhất, không phải bình phương.",
      "Đáp án sai vì tổn thất tăng theo chiều dài chứ không giảm.",
      "Đáp án sai vì chiều dài tăng làm tổn thất tăng theo.",
      "Đáp án đúng vì theo công thức Darcy-Weisbach và định luật dòng chảy tầng, tổn thất cột áp tỷ lệ thuận với chiều dài ống $l$ ($h_d \\sim l$)."
    ]
  },
  {
    "n": 28,
    "t": "Xét dòng chảy rối trong ống. Gọi $\\Delta$-độ nhám tuyệt đối, $\\delta_{t}$- chiều dày lớp chảy tầng sát thành. Thành ống gọi là trơn thủy lực khi:",
    "i": [],
    "o": [
      "$\\Delta\\  \\approx \\ \\delta_{t}$",
      "$\\Delta\\  &lt; \\ \\delta_{t}$",
      "$\\Delta\\  &gt; \\ \\delta_{t}$",
      "Khác"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án sai vì khi xấp xỉ nhau thì dòng chảy nằm ở vùng chuyển tiếp.",
      "Đáp án đúng vì khi độ nhám nhỏ hơn nhiều chiều dày lớp chảy tầng $\\Delta < \\delta_{t}$, các mố nhám nằm gọn trong lớp chảy tầng và thành được coi là trơn thủy lực.",
      "Đáp án sai vì khi độ nhám lớn hơn chiều dày lớp chảy tầng thì thành trở thành nhám.",
      "Đáp án sai vì có đáp án B là chính xác."
    ]
  }
];
