window.CURRENT_QUESTIONS = [
  {
    "n": 1,
    "t": "Cho phương trình động lượng viết cho phần chất lỏng nằm giữa mặt cắt 1 và 2 $\\rho\\ Q(\\beta_{2}\\ {\\overrightarrow{v}}_{2}\\  - \\ \\beta_{1}\\ {\\overrightarrow{v}}_{1})\\  = \\ \\sum\\ {\\overrightarrow{F}}_{\\text{ngoại lực}}$.<br>Tìm câu sai:",
    "i": [
      "img/p3_lt_qunknown.webp"
    ],
    "o": [
      "$v$ là vận tốc trung bình mặt cắt.",
      "$Q$ là lưu lượng thể tích.",
      "$\\beta$ là hệ số hiệu chỉnh do phân bố động lượng không đều trên mặt cắt.",
      "Vế phải gồm trọng lực; lực thành ống tác dụng lên chất lỏng, không gồm áp lực tại mặt cắt 1 và 2."
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Phát biểu đúng: $v$ đại diện cho vận tốc trung bình trên mặt cắt.",
      "Phát biểu đúng: $Q$ là lưu lượng thể tích qua mặt cắt.",
      "Phát biểu đúng: $\beta$ là hệ số hiệu chỉnh động lượng do sự phân bố vận tốc không đều.",
      "Phát biểu sai: Vế phải của phương trình động lượng bắt buộc phải bao gồm cả áp lực thủy tĩnh tại các mặt cắt 1 và 2."
    ]
  },
  {
    "n": 2,
    "t": "Trong dòng chảy có áp trong ống tròn nằm ngang có đường kính là $d$, áp suất tại mặt cắt trước là $p_{1}$, tại mặt cắt sau là $p_{2}$, ta có quan hệ giữa $p_{1}$ và $p_{2}$:",
    "i": [],
    "o": [
      "$p_{1}\\  = \\ p_{2}$",
      "$p_{1}\\  &lt; \\ p_{2}$",
      "Phụ thuộc vào điều kiện cụ thể của dòng chảy",
      "$p_{1}\\  &gt; \\ p_{2}$"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Sai vì ống nằm ngang và có tổn thất năng lượng nên áp suất không thể bảo toàn.",
      "Sai vì theo chiều dòng chảy luôn có tổn thất năng lượng làm áp suất giảm.",
      "Sai vì quan hệ áp suất được xác định rõ ràng qua phương trình Bernoulli.",
      "Đúng vì dòng chảy theo chiều từ 1 đến 2, do có tổn thất năng lượng nên áp suất giảm dần theo chiều dài, tức $p_1 > p_2$."
    ]
  },
  {
    "n": 3,
    "t": "Chất lỏng chảy trong ống loe như hình vẽ. Cho $Q\\  = \\ \\text{const}$ theo thời gian. Tìm câu đúng",
    "i": [
      "img/p3_lt_qunknown_2.webp"
    ],
    "o": [
      "Dòng là đều",
      "Dòng là không ổn định",
      "Dòng là ổn định",
      "Khác"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Sai vì diện tích mặt cắt thay đổi dọc theo chiều dài ống nên vận tốc thay đổi, dòng là không đều.",
      "Sai vì lưu lượng $Q = \\text{const}$ theo thời gian, tức trạng thái chuyển động không đổi theo thời gian.",
      "Đúng vì điều kiện $Q = \\text{const}$ theo thời gian đặc trưng cho dòng chảy ổn định (dừng).",
      "Sai vì đáp án C đã phản ánh chính xác bản chất hiện tượng."
    ]
  },
  {
    "n": 4,
    "t": "Hệ số hiệu chỉnh động năng $\\alpha$ sử dụng trong phương trình:",
    "i": [],
    "o": [
      "Phương trình Euler",
      "Liên tục",
      "Động lượng",
      "Bernoulli của chất lỏng thực"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Sai vì phương trình Euler áp dụng cho chất lỏng lý tưởng không có ma sát.",
      "Sai vì phương trình liên tục chỉ biểu diễn định luật bảo toàn khối lượng.",
      "Sai vì phương trình động lượng sử dụng hệ số hiệu chỉnh động lượng $\\beta$.",
      "Đúng vì hệ số $\\alpha$ được đưa vào phương trình Bernoulli để hiệu chỉnh động năng cho chất lỏng thực có ma sát."
    ]
  },
  {
    "n": 5,
    "t": "Tìm câu đúng. Với chất lỏng thực, dọc theo đường dòng",
    "i": [],
    "o": [
      "$(z + p/\\gamma + u^{2}/2g)$ luôn giảm",
      "$(z + p/\\gamma + u^{2}/2g)$ có thể tăng hoặc giảm",
      "$(z + p/\\gamma + u^{2}/2g)$ luôn tăng",
      "Khác"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đúng vì đối với chất lỏng thực, luôn có tổn thất năng lượng dọc theo chiều chuyển động nên cột nước toàn phần $(z + p/\\gamma + u^2/2g)$ luôn giảm.",
      "Sai vì năng lượng chỉ có thể giảm chứ không thể tăng lên đối với chất lỏng thực.",
      "Sai vì cột nước toàn phần không thể tăng dọc theo chiều dòng chảy khi có ma sát.",
      "Sai vì đáp án A đã là câu trả lời chính xác nhất."
    ]
  },
  {
    "n": 6,
    "t": "Dòng chảy rối qua cút cong nằm trên mặt phẳng ngang, biết mặt cắt 1 - 1 có diện tích $S_{1}$, áp suất $p_{1}$, vận tốc $v_{1}$, mặt cắt 2 - 2 có diện tích $S_{2}$, $h_{W}$ là tổn thất năng lượng của dòng chảy trong ống, áp suất khí quyển là $p_{a}$. Áp suất tại mặt cắt 2 - 2:",
    "i": [
      "img/p3_lt_qunknown_3.webp"
    ],
    "o": [
      "$p_{2}\\  = \\ p_{1}\\  + \\ \\frac{\\rho(v_{1}^{2}\\  - \\ v_{2}^{2})}{2}\\  + \\ h_{w}$",
      "$p_{2}\\  = \\ p_{a}$",
      "$p_{2}\\  = \\ p_{1}\\  + \\ \\frac{\\gamma(v_{1}^{2}\\  - \\ v_{2}^{2})}{2}\\  + \\ h_{w}$",
      "$p_{2}\\  = \\ p_{1}\\  + \\ \\frac{\\rho(v_{1}^{2}\\  - \\ v_{2}^{2})}{2}\\  - \\ \\gamma\\ h_{w}$"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Sai vì hệ số biểu diễn áp suất và đơn vị tổn thất năng lượng $h_w$ chưa chính xác.",
      "Sai vì áp suất tại mặt cắt 2 không nhất thiết bằng áp suất khí quyển.",
      "Sai vì các hệ số năng lượng chưa phù hợp với công thức Bernoulli dạng áp suất.",
      "Đúng theo phương trình Bernoulli viết cho hai mặt cắt 1 và 2 của chất lỏng thực."
    ]
  },
  {
    "n": 7,
    "t": "Chuyển động trong ống tròn nằm ngang có đường đo áp như hình vẽ. Giá trị $3\\text{m}$ đo từ tâm ống biểu diễn:",
    "i": [
      "img/p3_lt_qunknown_4.webp"
    ],
    "o": [
      "$Z_{2}\\  + \\ \\frac{p_{2}}{\\gamma}\\  + \\ \\frac{\\alpha_{2}\\ v_{2}^{2}}{2g}$",
      "Các đáp án kia đều sai.",
      "$\\frac{p_{1}}{\\gamma}\\  + \\ \\frac{\\alpha_{1}\\ v_{1}^{2}}{2g}$",
      "$\\frac{p_{1}}{\\gamma}$"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Sai vì biểu thức này bao gồm cả thành phần động năng.",
      "Đúng vì giá trị $3\\text{m}$ đo từ tâm ống biểu diễn áp năng $\\frac{p_2}{\\gamma}$ tại mặt cắt 2, trong khi các đáp án kia đều không khớp.",
      "Sai vì đây là biểu thức năng lượng tại mặt cắt 1.",
      "Sai vì đây chỉ là ký hiệu thành phần áp năng chưa đủ để biểu diễn toàn bộ tổng thể giá trị đo."
    ]
  },
  {
    "n": 8,
    "t": "Chất lỏng mà chuyển động của nó được mô tả bởi phương trình Euler thuỷ động $\\overrightarrow{F}\\  - \\ \\frac{1}{\\rho}\\text{grad }p\\  = \\ \\frac{d\\overrightarrow{u}}{dt}$ là chất lỏng:",
    "i": [],
    "o": [
      "Nhớt",
      "Phi Newton",
      "Không nhớt",
      "Nén được"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Sai vì phương trình Euler trên không chứa số hạng lực nhớt.",
      "Sai vì chất lỏng phi Newton có quy luật ứng suất dẻo phức tạp hơn.",
      "Đúng vì phương trình Euler thủy động dạng này chỉ áp dụng cho chất lỏng lý tưởng không nhớt.",
      "Sai vì tính nén được hay không không ảnh hưởng trực tiếp đến việc bỏ qua hay giữ lại số hạng lực nhớt trong phương trình Euler cơ bản này."
    ]
  },
  {
    "n": 9,
    "t": "Cho dòng chất lỏng không nén được chuyển động dừng, ta có:",
    "i": [],
    "o": [
      "$M\\  = \\ \\text{const}$, với $M$ là lưu lượng khối lượng",
      "$G\\  = \\ \\text{const}$, với $G$ là lưu lượng trọng lượng",
      "Các đáp án kia đều đúng",
      "$Q\\  = \\ \\text{const}$, với $Q$ là lưu lượng thể tích"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đúng vì đối với chất lỏng không nén được chuyển động dừng, lưu lượng khối lượng $M = \\text{const}$.",
      "Đúng vì lưu lượng trọng lượng $G = \\text{const}$ cũng là hệ quả của phương trình liên tục.",
      "Đúng vì cả ba đại lượng lưu lượng thể tích, khối lượng và trọng lượng đều không đổi theo thời gian và không gian dọc dòng.",
      "Đúng vì lưu lượng thể tích $Q = \\text{const}$ là điều kiện kinh điển của phương trình liên tục."
    ]
  },
  {
    "n": 10,
    "t": "Đường dòng là :",
    "i": [],
    "o": [
      "Đường biểu diễn vận tốc trong dòng chảy",
      "Đường bất kỳ được đặt ra để thuận tiện cho việc nghiên cứu",
      "Đường mà véc tơ vận tốc của mọi phần tử chất lỏng trên nó tiếp tuyến với nó",
      "Đường biểu diễn quĩ đạo chuyển động của một phần tử chất lỏng"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Sai vì đường biểu diễn vận tốc thường gọi là biểu đồ vận tốc trên mặt cắt.",
      "Sai vì đường dòng có định nghĩa vật lý rõ ràng trong cơ học chất lỏng.",
      "Đúng vì đường dòng là đường cong mà tiếp tuyến tại mọi điểm trùng với véc tơ vận tốc của phần tử chất lỏng tại thời điểm đó.",
      "Sai vì đường biểu diễn quỹ đạo chuyển động của một phần tử theo thời gian là đường quỹ đạo, khác với đường dòng tại một thời điểm."
    ]
  },
  {
    "n": 11,
    "t": "Đường dòng trùng với quĩ đạo khi:",
    "i": [],
    "o": [
      "Chuyển động có xoáy",
      "Chuyển động có thế",
      "Chuyển động phụ thuộc thời gian",
      "Chuyển động không phụ thuộc thời gian"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A sai vì chuyển động có xoáy quỹ đạo đường dòng và quỹ đạo hạt chất lỏng thường không trùng nhau.",
      "Đáp án B sai vì chuyển động có thế liên quan đến vận tốc có hàm thế, không phải điều kiện để đường dòng trùng quỹ đạo.",
      "Đáp án C sai vì chuyển động phụ thuộc thời gian (không ổn định) làm thay đổi hình dạng đường dòng theo thời gian.",
      "Đáp án D đúng vì trong chuyển động không phụ thuộc thời gian (chuyển động dừng), các đặc trưng không đổi theo thời gian nên đường dòng trùng với quỹ đạo hạt chất lỏng."
    ]
  },
  {
    "n": 12,
    "t": "Đường năng và đường đo áp:",
    "i": [],
    "o": [
      "Luôn luôn dốc lên",
      "Không bao giờ trùng nhau",
      "Luôn luôn dốc xuống",
      "Có thể trùng nhau"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A sai vì đường năng và đường đo áp có thể nằm ngang hoặc dốc xuống theo chiều dòng chảy, không thể luôn dốc lên.",
      "Đáp án B sai vì tại các mặt cắt hở hoặc khi vận tốc bằng không, đường năng và đường đo áp hoàn toàn có thể trùng nhau.",
      "Đáp án C sai vì đường đo áp có thể dốc lên ở những đoạn ống mở rộng hoặc dòng chảy đi lên.",
      "Đáp án D đúng vì tại các mặt cắt có vận tốc bằng không hoặc trong điều kiện đặc biệt, hai đường này có thể trùng nhau."
    ]
  },
  {
    "n": 13,
    "t": "Dòng chảy qua cút cong nằm trên mặt phẳng ngang, biết mặt cắt 1-1 có áp suất $p_{1}$, vận tốc $v_{1}$, mặt cắt 2-2 có vận tốc $v_{2}$. Bỏ qua tổn thất. Áp suất tại mặt cắt 2-2:",
    "i": [
      "img/p3_lt_qunknown_5.webp"
    ],
    "o": [
      "Giá trị của $p_{2}$ phụ thuộc vào $v_{1},\\ v_{2}$ và $p_{1}$",
      "$p_{2}\\  = \\ p_{a}$",
      "$p_{2}\\  &lt; \\ p_{a}$",
      "$p_{2}\\  &gt; \\ p_{a}$"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng vì theo phương trình Bernoulli viết cho hai mặt cắt $1-1$ và $2-2$, áp suất $p_2$ được xác định thông qua $p_1, v_1, v_2$ và hình học.",
      "Đáp án B sai vì áp suất $p_2$ không nhất thiết phải bằng áp suất khí quyển $p_a$ nếu ống kín hoặc có điều kiện biên khác.",
      "Đáp án C sai vì giá trị $p_2$ có thể lớn hơn hoặc nhỏ hơn áp suất khí quyển tùy thuộc vào năng lượng dòng chảy.",
      "Đáp án D sai vì không có cơ sở khẳng định $p_2$ luôn lớn hơn áp suất khí quyển trong mọi trường hợp cút cong."
    ]
  },
  {
    "n": 14,
    "t": "Xét dòng chảy qua một đoạn ống mở rộng dần, bỏ qua ma sát thì tổng ngoại lực $\\sum\\ \\overrightarrow{F}$ trong phương trình động lượng áp dụng cho đoạn ống sẽ bao gồm:",
    "i": [],
    "o": [
      "Áp lực tại hai mặt cắt vào và ra đoạn ống; phản lực từ thành ống lên thể tích kiểm tra; trọng lực của chất lỏng trong thể tích kiểm tra",
      "Lực do ứng suất cắt tạo ra xung quanh thành ống; phản lực từ thành ống lên thể tích kiểm tra",
      "Trọng lực của thể tích kiểm tra; phản lực từ thành ống lên thể tích kiểm tra; lực do áp suất gây nên trong đoạn ống",
      "Các đáp án kia đều sai"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng vì tổng ngoại lực tác dụng lên thể tích kiểm tra bao gồm áp lực tại hai mặt cắt, phản lực thành ống và trọng lực.",
      "Đáp án B sai vì thiếu thành phần trọng lực và áp lực tại các mặt cắt vào, ra.",
      "Đáp án C sai vì thiếu lực do áp suất tác dụng tại hai mặt cắt đầu và cuối của đoạn ống.",
      "Đáp án D sai vì đáp án A đã liệt kê đầy đủ và chính xác các thành phần ngoại lực."
    ]
  },
  {
    "n": 15,
    "t": "Điều nào sau đây là điều kiện cần để áp dụng phương trình:<br>$z_{1}\\  + \\ \\frac{p_{1}}{\\gamma}\\  + \\ \\frac{v_{1}^{2}}{2g}\\  = \\ z_{2}\\  + \\ \\frac{p_{2}}{\\gamma}\\  + \\ \\alpha_{2}\\ \\frac{v_{2}^{2}}{2g}\\  + \\ h_{w1 - 2}$<br>1. Điểm 1 và 2 nằm trên một đường dòng.<br>2. Tính theo áp suất dư.<br>3. Chất lỏng chuyển động dừng, không nén được, lực khối chỉ có trọng lực.<br>4. Chất lỏng nén được.<br>5. Dòng chảy đều hoặc biến đổi dần.",
    "i": [],
    "o": [
      "3 , 4 , 5",
      "1 , 2 , 3",
      "2 , 3 , 4",
      "1 , 3 , 5"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án A sai vì chất lỏng nén được (ý 4) không thỏa mãn điều kiện áp dụng phương trình Bernoulli cho dòng chảy rối hoặc dòng thực thông thường dạng này.",
      "Đáp án B đúng vì đây là các điều kiện cơ bản: áp dụng cho dòng chảy qua hai điểm trên một đường dòng (1), tính theo áp suất dư (2), và chất lỏng dừng, không nén được, trọng lực là lực khối duy nhất (3).",
      "Đáp án C sai vì điều kiện 1 (nằm trên một đường dòng) là bắt buộc đối với phương trình Bernoulli nguyên thủy trước khi tích phân cho toàn dòng.",
      "Đáp án D sai vì điều kiện 5 (dòng chảy đều hoặc biến đổi dần) áp dụng cho phương trình cho toàn dòng, còn ý 2 và 3 mới phù hợp ở đây."
    ]
  },
  {
    "n": 16,
    "t": "Điều nào áp dụng được cho chất lỏng thực mà không cho chất lỏng lý tưởng:",
    "i": [],
    "o": [
      "$e\\  = \\ z\\  + \\ \\frac{p}{\\gamma}\\  + \\ \\frac{v^{2}}{2g}$",
      "Các đáp án B và D đều đúng",
      "Phương trình động lượng",
      "Công thức : $T\\  = \\ \\mu.S.\\frac{du}{dy}$"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A sai vì phương trình Bernoulli áp dụng được cho cả chất lỏng lý tưởng và chất lỏng thực (có bổ sung tổn thất).",
      "Đáp án B sai vì chỉ có đáp án D là đặc trưng riêng cho chất lỏng thực.",
      "Đáp án C sai vì phương trình động lượng áp dụng được cho cả chất lỏng lý tưởng lẫn chất lỏng thực.",
      "Đáp án D đúng vì công thức ứng suất tiếp $\tau = \beta \frac{du}{dy}$ chỉ xuất hiện ở chất lỏng thực do có độ nhớt $\text{viskosity}$, chất lỏng lý tưởng không có độ nhớt."
    ]
  },
  {
    "n": 17,
    "t": "Dòng chảy có áp qua đường ống tròn có đường kính ống $d_{1}$ vào đường ống tròn có đường kính ống $d_{2}$. Nếu đường kính $d_{1}\\  = \\ 2d_{2}$ thì vận tốc $v_{2}$ bằng:",
    "i": [],
    "o": [
      "$\\frac{1}{4}v_{1}$",
      "$\\frac{1}{2}v_{1}$",
      "$2v_{1}$",
      "$4v_{1}$"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A sai vì theo phương trình liên tục, vận tốc phải tăng lên chứ không giảm khi diện tích giảm.",
      "Đáp án B sai vì vận tốc tỷ lệ nghịch với bình phương đường kính.",
      "Đáp án C sai vì nếu đường kính giảm một nửa thì diện tích giảm 4 lần, dẫn đến vận tốc tăng 4 lần chứ không phải 2 lần.",
      "Đáp án D đúng vì theo phương trình liên tục $v_1 A_1 = v_2 A_2$, với $d_1 = 2d_2$ ta có $A_1 = 4A_2$, suy ra $v_2 = 4v_1$."
    ]
  },
  {
    "n": 18,
    "t": "Các giả thiết về dòng chảy để dẫn dắt đến công thức: $gz\\  + \\ \\frac{u^{2}}{2}\\  + \\ \\int\\ \\frac{dp}{\\rho}\\  = \\ \\text{const}$ là:",
    "i": [],
    "o": [
      "Lý tưởng, dừng, khối lượng riêng $\\rho$ là hàm của áp suất $p$, dọc theo 1 đường dòng",
      "Lý tưởng, đều, khối lượng riêng $\\rho$ là hàm của áp suất $p$, dọc theo 1 đường dòng.",
      "Dừng, đều, không nén được, dọc theo 1 đường dòng",
      "Lý tưởng, dừng, không nén được, dọc theo 1 đường dòng"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng vì đây là phương trình Euler tích phân dọc theo một đường dòng cho chất lỏng lý tưởng, chuyển động dừng và có khối lượng riêng là hàm của áp suất.",
      "Đáp án B sai vì giả thiết chuyển động phải là dừng chứ không phải đều.",
      "Đáp án C sai vì giả thiết phải là chất lỏng lý tưởng chứ không phải chất lỏng thực.",
      "Đáp án D sai vì phương trình này tổng quát cho chất lỏng chịu nén với $\rho = \rho(p)$, không giới hạn ở chất lỏng không nén được."
    ]
  },
  {
    "n": 19,
    "t": "Tìm câu sai:",
    "i": [],
    "o": [
      "Chuyển động không áp là chuyển động có áp suất chân không",
      "Chuyển động ổn định là chuyển động tại mỗi điểm cố định trong không gian, đặc trưng chuyển động không thay đổi theo thời gian",
      "Chuyển động có áp là chuyển động có chênh lệch áp suất giữa các mặt cắt",
      "Chuyển động đều là chuyển động có phân bố vận tốc không đổi dọc theo dòng chảy"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đáp án A đúng là câu sai cần tìm vì chuyển động không áp (như dòng hở) không nhất thiết phải có áp suất chân không mà thường tiếp xúc với áp suất khí quyển.",
      "Đáp án B đúng vì đây là định nghĩa chuẩn của chuyển động ổn định (dừng).",
      "Đáp án C đúng vì chuyển động có áp là dòng chảy có áp suất thay đổi và tạo ra chênh lệch áp suất giữa các mặt cắt.",
      "Đáp án D đúng vì chuyển động đều có đặc trưng hình học và thủy lực không thay đổi dọc theo chiều dài dòng chảy."
    ]
  },
  {
    "n": 20,
    "t": "Các số hạng trong phương trình: $z\\  + \\ \\frac{p}{\\gamma}\\  + \\ \\frac{u^{2}}{2g}\\  = \\ \\text{const}$ có đơn vị là:",
    "i": [],
    "o": [
      "m.N/kg",
      "m.N/m³",
      "m.N/s",
      "m.N/N"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A sai vì đơn vị của cột áp không phải là $\text{m.N/kg}$.",
      "Đáp án B sai vì đơn vị không phải là $\text{m.N/m}^3$.",
      "Đáp án C sai vì không đúng về mặt thứ nguyên năng lượng trên trọng lượng.",
      "Đáp án D đúng vì mỗi số hạng biểu diễn một chiều cao cột áp có đơn vị mét, viết dưới dạng thứ nguyên là $\text{m}\frac{\text{N}}{\text{N}}$ (hoặc mét)."
    ]
  },
  {
    "n": 21,
    "t": "Phương trình liên tục của chất lỏng chuyển động dừng chảy có áp trong ống tròn có dạng:",
    "i": [],
    "o": [
      "$Q\\  = \\ \\rho\\ vS$",
      "$\\rho_{1}\\ S_{1}\\  = \\ \\rho_{2}\\ S_{2}$",
      "$u_{1}\\ dS_{1}\\  = \\ u_{2}\\ dS_{2}$",
      "$v_{1}\\ d_{1}^{2}\\  = \\ v_{2}\\ d_{2}^{2}$"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Sai vì đây không phải công thức chuẩn của phương trình liên tục cho dòng có áp trong ống tròn.",
      "Sai vì đây là biểu thức cho dòng nguyên tố tổng quát chưa áp dụng cho ống tròn.",
      "Sai vì đây là dạng vi phân cho dòng nguyên tố không phù hợp với yêu cầu đề bài.",
      "Đúng vì từ phương trình liên tục $Q = v_1 S_1 = v_2 S_2$ với diện tích $S = \frac{\\pi d^2}{4}$ ta suy ra $v_1 d_1^2 = v_2 d_2^2$."
    ]
  },
  {
    "n": 22,
    "t": "Tìm câu sai: Điều kiện để viết phương trình Bernuli cho toàn dòng chất lỏng thực là:",
    "i": [],
    "o": [
      "Chất lỏng không nhớt.",
      "Dòng chảy ổn định, dọc theo đường dòng",
      "Lực khối chỉ là trọng lực.",
      "Trục z hướng thẳng đứng lên trên."
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đúng vì chất lỏng thực luôn có độ nhớt, giả thiết không nhớt chỉ áp dụng cho chất lỏng lý tưởng.",
      "Sai vì đây là điều kiện đúng để viết phương trình Bernoulli cho dòng chất lỏng thực.",
      "Sai vì giả thiết lực khối chỉ là trọng lực là hoàn toàn chính xác.",
      "Sai vì trục tọa độ $z$ luôn được chọn hướng thẳng đứng lên trên trong các bài toán thủy lực."
    ]
  },
  {
    "n": 23,
    "t": "Độ dốc thuỷ lực $J\\  = \\ 0,03$ có nghĩa là:",
    "i": [],
    "o": [
      "Đường ống nghiêng so với mặt phẳng ngang một góc $\\alpha$ sao cho $\\text{tg}\\alpha\\  = \\ 0,03$",
      "Trung bình cứ $1\\text{m}$ chiều dài dòng chảy thì tổn thất năng lượng đơn vị là $0,03\\text{ J}$",
      "Trung bình cứ $1\\text{m}$ chiều dài dòng chảy thì tổn thất năng lượng đơn vị là $0,03\\text{ m}$",
      "Đường ống nghiêng so với mặt phẳng thẳng đứng một góc $\\alpha$ sao cho $\\text{tg}\\alpha\\  = \\ 0,03$"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Sai vì độ dốc thủy lực không liên quan đến góc nghiêng của đường ống so với mặt phẳng ngang.",
      "Sai vì đơn vị của tổn thất năng lượng đơn vị là mét (m) chứ không phải Joule (J).",
      "Đúng vì độ dốc thủy lực $J$ biểu thị tổn thất năng lượng trên một đơn vị chiều dài dòng chảy, tức là $0,03\\text{ m/m}$.",
      "Sai vì độ dốc thủy lực không xác định qua góc nghiêng so với mặt phẳng thẳng đứng."
    ]
  },
  {
    "n": 24,
    "t": "Phương trình Bernoulli thể hiện:",
    "i": [],
    "o": [
      "Định luật bảo toàn moment động lượng cho khối chất lỏng chuyển động",
      "Định luật bảo toàn khối lượng cho khối chất lỏng chuyển động",
      "Định luật bảo toàn động lượng cho khối chất lỏng chuyển động",
      "Định luật bảo toàn năng lượng cho khối chất lỏng chuyển động"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Sai vì phương trình Bernoulli không xuất phát từ định luật bảo toàn moment động lượng.",
      "Sai vì định luật bảo toàn khối lượng được thể hiện qua phương trình liên tục.",
      "Sai vì phương trình bảo toàn động lượng thường dùng để tính lực tác dụng.",
      "Đúng vì phương trình Bernoulli thực chất là biểu hiện của định luật bảo toàn và chuyển hóa năng lượng cho dòng chất lỏng."
    ]
  },
  {
    "n": 25,
    "t": "Đường dòng trong dòng chảy đều:",
    "i": [],
    "o": [
      "Luôn luôn tiếp tuyến với các vectơ vận tốc",
      "Luôn luôn vuông góc với mặt cắt ướt đi qua nó",
      "Luôn luôn song song với nhau",
      "Các đáp án kia đều đúng"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đúng vì đường dòng trong mọi chuyển động đều phải tiếp tuyến với vectơ vận tốc tại mọi điểm.",
      "Đúng vì trong dòng chảy đều, các đặc trưng dòng chảy không đổi nên đường dòng vuông góc với mặt cắt ướt.",
      "Đúng vì các đường dòng trong dòng chảy đều là các đường thẳng song song với nhau.",
      "Đúng vì cả ba nhận định A, B và C đều chính xác đối với đặc điểm của dòng chảy đều."
    ]
  },
  {
    "n": 26,
    "t": "Dòng chảy đều là dòng chảy có:",
    "i": [],
    "o": [
      "Không có đáp án nào đúng",
      "Phân bố vận tốc trên mặt cắt ướt không đổi dọc theo dòng chảy",
      "Vận tốc không đổi trên mặt cắt bất kỳ",
      "Vận tốc không đổi trên một mặt cắt ướt"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Sai vì đáp án B đã là một phát biểu chính xác.",
      "Đúng vì dòng chảy đều là dòng chảy có các đặc trưng hình học và phân bố vận tốc trên mặt cắt ướt không đổi dọc theo chiều chuyển động.",
      "Sai vì vận tốc tại các điểm khác nhau trên một mặt cắt ướt có thể khác nhau do ma sát.",
      "Sai vì vận tốc trên một mặt cắt ướt có thể thay đổi từ điểm này sang điểm khác."
    ]
  },
  {
    "n": 27,
    "t": "Ý nghĩa của độ cao vận tốc:",
    "i": [],
    "o": [
      "Là độ cao thẳng đứng tối đa mà một đơn vị trọng lượng chất lỏng đạt được khi có vận tốc ban đầu là $v$",
      "Chỉ đơn thuần là một số được tính theo $v$",
      "Là năng lượng của một đơn vị khối lượng chất lỏng",
      "Là động năng của một đơn vị khối lượng chất lỏng"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đúng vì độ cao vận tốc $\\frac{v^2}{2g}$ đại diện cho chiều cao mà một đơn vị trọng lượng chất lỏng có thể đạt được nhờ động năng của nó.",
      "Sai vì đây là một đại lượng có ý nghĩa vật lý rõ ràng về mặt năng lượng.",
      "Sai vì đây là năng lượng tính cho một đơn vị trọng lượng chứ không phải đơn vị khối lượng.",
      "Sai vì đơn vị của nó là mét chiều cao cột nước, tương ứng với năng lượng tính trên một đơn vị trọng lượng."
    ]
  },
  {
    "n": 28,
    "t": "Trong chuyển động ổn định:",
    "i": [],
    "o": [
      "Các đường dòng song song với nhau",
      "Đường dòng trùng với quỹ đạo",
      "Dạng của các đường dòng thay đổi theo thời gian",
      "Đường dòng không trùng với quỹ đạo"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Sai vì các đường dòng không nhất thiết phải song song trong chuyển động ổn định tổng quát.",
      "Đúng vì trong chuyển động ổn định (dừng), các đặc trưng không đổi theo thời gian nên đường dòng trùng với quỹ đạo hạt chất lỏng.",
      "Sai vì trong chuyển động ổn định, dạng của các đường dòng cố định theo thời gian.",
      "Sai vì đường dòng luôn trùng với quỹ đạo trong trường hợp chuyển động ổn định."
    ]
  },
  {
    "n": 29,
    "t": "Thế năng đơn vị là:",
    "i": [],
    "o": [
      "$z\\  + \\ p/\\gamma$",
      "Thế năng của một đơn vị trọng lượng chất lỏng",
      "Có đơn vị là m",
      "Các đáp án kia đều đúng"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đúng vì thế năng đơn vị bao gồm vị năng $z$ và áp năng $\\frac{p}{\\gamma}$.",
      "Đúng vì thế năng đơn vị được định nghĩa là năng lượng tiềm tàng của một đơn vị trọng lượng chất lỏng.",
      "Đúng vì các đại lượng này được đo bằng cột nước nên có đơn vị là mét (m).",
      "Đúng vì tất cả các phát biểu A, B và C đều mô tả chính xác về thế năng đơn vị."
    ]
  },
  {
    "n": 30,
    "t": "Dòng chất lỏng chảy trong ống nằm ngang như hình bên, người ta lắp 3 ống đo áp tại 3 vị trí. Mức chất lỏng dâng lên trong các ống này sẽ là:",
    "i": [
      "img/p3_lt_qunknown_6.webp"
    ],
    "o": [
      "Thấp nhất trong ống 1, trong ống 2 và 3 cao bằng nhau.",
      "Dâng cao nhất trong ống 1, trong ống 2 và 3 cao bằng nhau.",
      "Dâng cao như nhau trong 3 ống.",
      "Dâng cao nhất trong ống 1, sau đó đến ống 2 và thấp nhất trong ống 3"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Sai vì mức nước trong các ống đo áp phụ thuộc vào áp suất tại các vị trí khác nhau.",
      "Sai vì áp suất không giống nhau tại các tiết diện có diện tích khác nhau.",
      "Sai vì ống nằm ngang có tiết diện thay đổi dẫn đến vận tốc và áp suất thay đổi theo chiều chuyển động.",
      "Đúng vì theo phương trình Bernoulli, tại nơi ống thu hẹp (tiết diện 1) vận tốc lớn thì áp suất tĩnh nhỏ, nhưng theo chiều dòng chảy có tổn thất năng lượng nên mức nước trong ống đo áp giảm dần từ 1 đến 3."
    ]
  },
  {
    "n": 31,
    "t": "Tìm câu sai:<br>Xét thể tích cố định chứa chất lỏng chuyển động với nhiều cửa vào và cửa ra, dòng là ổn định. Khi đó",
    "i": [
      "img/p3_lt_qunknown_7.webp"
    ],
    "o": [
      "Trọng lượng vào bằng trọng lượng ra, trong cùng khoảng thời gian",
      "Tổng lưu lượng vào=tổng lưu lượng ra",
      "Khác",
      "Khối lượng trong thể tích là không đổi"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án A sai vì trọng lượng chất lỏng vào và ra không nhất thiết phải bằng nhau khi xét các thể tích và điều kiện khác nhau.",
      "Đáp án B đúng vì theo phương trình liên tục cho dòng ổn định, tổng lưu lượng đi vào bằng tổng lưu lượng đi ra khỏi thể tích cố định.",
      "Đáp án C sai vì đã có đáp án B mô tả chính xác tính chất của dòng ổn định.",
      "Đáp án D sai vì khối lượng trong thể tích cố định không đổi là hệ quả của dòng ổn định, nhưng ý B mới là phát biểu trực tiếp về tổng lưu lượng."
    ]
  },
  {
    "n": 32,
    "t": "Chất lỏng chảy trong ống có đường kính không đổi như hình vẽ. Cho $Q$ tăng dần theo thời gian.<br>Tìm câu đúng",
    "i": [
      "img/p3_lt_qunknown_8.webp"
    ],
    "o": [
      "Dòng là ổn định",
      "Dòng không ổn định",
      "Dòng là đều",
      "Dòng là không đều"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì $Q$ thay đổi theo thời gian nên các thông số thủy lực thay đổi, dẫn đến dòng không ổn định.",
      "Đáp án B sai vì câu hỏi yêu cầu tìm câu đúng, dòng không ổn định là đúng bản chất nhưng trùng với đề, xem lại hình vẽ và các tính chất.",
      "Đáp án C đúng vì ống có đường kính không đổi nên vận tốc tại mọi điểm trên chiều dài không thay đổi theo không gian, do đó dòng là đều.",
      "Đáp án D sai vì dòng không đều xảy ra khi vận tốc thay đổi theo chiều dài, nhưng ở đây đường kính ống không đổi."
    ]
  },
  {
    "n": 33,
    "t": "Chất lỏng chảy trong ống có đường kính không đổi như hình vẽ. Cho $Q$ tăng dần theo thời gian. Tìm câu đúng",
    "i": [
      "img/p3_lt_qunknown_9.webp"
    ],
    "o": [
      "Khác",
      "Dòng là đều",
      "Dòng là ổn định",
      "Dòng là không đều"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Đáp án A sai vì đã có đáp án B là câu trả lời chính xác.",
      "Đáp án B đúng vì đường kính ống không đổi nên diện tích mặt cắt ngang không đổi theo chiều dài, suy ra dòng là dòng đều.",
      "Đáp án C sai vì $Q$ tăng dần theo thời gian nên dòng phải là không ổn định.",
      "Đáp án D sai vì vận tốc không thay đổi theo chiều dài ống nên dòng không thể là không đều."
    ]
  },
  {
    "n": 34,
    "t": "Một phần tử chất lỏng ở độ cao $z$ so với mặt chuẩn và có áp suất $p$. Thế năng của một đơn vị khối lượng chất lỏng là:",
    "i": [],
    "o": [
      "$gz$",
      "$mgz$",
      "$gz\\  + \\ p/\\rho$",
      "$z\\  + \\ p/\\gamma$"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì $gz$ là thế năng của một đơn vị khối lượng chất lỏng.",
      "Đáp án B sai vì $mgz$ là thế năng toàn phần của một khối lượng $m$.",
      "Đáp án C đúng vì thế năng tính cho một đơn vị khối lượng chất lỏng bao gồm thế năng trọng trường $gz$ và thế năng áp suất $p/\rho$.",
      "Đáp án D sai vì đây là biểu thức của cột nước đo áp (đơn vị chiều dài)."
    ]
  },
  {
    "n": 35,
    "t": "Phương trình Bernoulli: $z_{1}\\  + \\ \\frac{p_{1}}{\\gamma}\\  + \\ \\alpha_{1}\\ \\frac{v_{1}^{2}}{2g}\\  = \\ z_{2}\\  + \\ \\frac{p_{2}}{\\gamma}\\  + \\ \\alpha_{2}\\ \\frac{v_{2}^{2}}{2g}\\  + \\ h_{w1 - 2}$",
    "i": [],
    "o": [
      "Dòng chảy của chất lỏng nén được",
      "Dòng chảy ổn định và không ổn định của chất lỏng",
      "Dòng chảy của chất lỏng chỉ chịu tác dụng của trọng lực",
      "Mọi loại dòng chảy"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì phương trình Bernoulli cơ bản áp dụng cho chất lỏng không chịu nén (mật độ không đổi).",
      "Đáp án B sai vì phương trình này chỉ áp dụng cho dòng chảy ổn định.",
      "Đáp án C đúng vì phương trình Bernoulli thường được thiết lập từ định luật bảo toàn năng lượng cho dòng chảy chịu tác dụng của trọng lực.",
      "Đáp án D sai vì phương trình có giới hạn áp dụng, không phải cho mọi loại dòng chảy."
    ]
  },
  {
    "n": 36,
    "t": "Độ cao vận tốc là:",
    "i": [],
    "o": [
      "$v$",
      "$\\sqrt{2gh}$",
      "Không có câu trả lời",
      "$u^{2}/2g$"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A sai vì $v$ là vận tốc dòng chảy, chưa phải là độ cao vận tốc.",
      "Đáp án B sai vì $\\sqrt{2gh}$ là công thức tính vận tốc theo định lý Torricelli.",
      "Đáp án C sai vì đã có đáp án D biểu diễn chính xác độ cao vận tốc.",
      "Đáp án D đúng vì độ cao vận tốc (cột nước vận tốc) được xác định bằng biểu thức $u^2/2g$ (hoặc $v^2/2g$ tùy ký hiệu)."
    ]
  },
  {
    "n": 37,
    "t": "Vị năng đơn vị là:",
    "i": [],
    "o": [
      "Cả ba đáp án kia đều sai",
      "có đơn vị là J",
      "$z$",
      "$z\\  + \\ p/\\gamma$"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì đã có đáp án C là đáp án đúng.",
      "Đáp án B sai vì vị năng đơn vị không có đơn vị là J (Joule là đơn vị của năng lượng).",
      "Đáp án C đúng vì vị năng của một đơn vị trọng lượng chất lỏng so với mặt chuẩn chính là tọa độ $z$.",
      "Đáp án D sai vì $z + p/\\gamma$ là tổng của vị năng và áp năng đơn vị (cột nước đo áp)."
    ]
  },
  {
    "n": 38,
    "t": "Trong phương trình: $\\rho\\ Q(\\beta_{2}\\ {\\overrightarrow{v}}_{2}\\  - \\ \\beta_{1}\\ {\\overrightarrow{v}}_{1})\\  = \\ \\sum\\ \\overrightarrow{F}$, $\\sum\\ \\overrightarrow{F}$ là :",
    "i": [],
    "o": [
      "Lực do chất lỏng tác dụng lên thành rắn",
      "Tổng ngoại lực tác dụng, bỏ qua trọng lực",
      "Tổng ngoại lực tác dụng lên khối chất lỏng được xét",
      "Tổng ngoại lực tác dụng lên toàn dòng chảy"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì lực do chất lỏng tác dụng lên thành rắn chỉ là một thành phần trong hệ lực tương tác.",
      "Đáp án B sai vì không được bỏ qua trọng lực khi lập phương trình cân bằng động lượng tổng quát.",
      "Đáp án C đúng vì $\\sum \\overrightarrow{F}$ là tổng tất cả các ngoại lực (cả lực khối và lực mặt) tác dụng lên thể tích/khối chất lỏng đang xét.",
      "Đáp án D sai vì lực chỉ tác dụng lên phần khối chất lỏng được giới hạn bởi thể tích kiểm soát, không phải toàn bộ dòng chảy dài vô hạn."
    ]
  },
  {
    "n": 39,
    "t": "Đường đo áp ($z + p/\\gamma$) dọc theo một đường ống tròn nằm ngang có đường kính không đổi:",
    "i": [],
    "o": [
      "Luôn luôn ở trên đường năng",
      "Có thể tăng hoặc giảm tùy thuộc vào tổn thất trên đường ống",
      "Luôn luôn dốc xuống theo chiều dòng chảy",
      "Luôn luôn dốc lên theo chiều dòng chảy"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Đáp án A sai vì đường đo áp luôn nằm dưới đường năng một khoảng bằng động năng đơn vị $\\alpha v^2/2g$.",
      "Đáp án B sai vì tổn thất luôn làm áp năng giảm theo chiều chuyển động trong ống có tiết diện không đổi.",
      "Đáp án C đúng vì dọc theo chiều dòng chảy luôn có tổn thất năng lượng, làm cho đường đo áp luôn dốc xuống theo chiều chuyển động.",
      "Đáp án D sai vì đường đo áp không thể dốc lên theo chiều dòng chảy do luôn tồn tại tổn thất năng lượng."
    ]
  },
  {
    "n": 40,
    "t": "Phương trình liên tục được xây dựng từ:",
    "i": [],
    "o": [
      "Định luật bảo toàn moment động lượng cho khối chất lỏng chuyển động",
      "Định luật bảo toàn động lượng cho khối chất lỏng chuyển động",
      "Định luật bảo toàn năng lượng cho khối chất lỏng chuyển động",
      "Định luật bảo toàn khối lượng cho khối chất lỏng chuyển động"
    ],
    "a": [
      "D"
    ],
    "explanations": [
      "Đáp án A sai vì phương trình liên tục không liên quan đến moment động lượng.",
      "Đáp án B sai vì định luật bảo toàn động lượng dùng để xây dựng phương trình động lượng (Euler/Navier-Stokes).",
      "Đáp án C sai vì định luật bảo toàn năng lượng dùng để xây dựng phương trình Bernoulli.",
      "Đáp án D đúng vì phương trình liên tục thể hiện định luật bảo toàn khối lượng cho dòng chảy chất lỏng."
    ]
  },
  {
    "n": 41,
    "t": "Chuyển động dừng là chuyển động mà:",
    "i": [],
    "o": [
      "Vận tốc tại vị trí quan sát cố định phụ thuộc vào $t$ còn áp suất tại vị trí quan sát cố định không phụ thuộc vào $t$",
      "Vận tốc, áp suất và khối lượng riêng tại vị trí quan sát cố định không phụ thuộc vào thời gian $t$",
      "Vận tốc và áp suất tại vị trí quan sát cố định phụ thuộc vào $t$, còn khối lượng riêng không phụ thuộc vào $t$",
      "Các thông số của dòng chảy tại vị trí quan sát cố định luôn phụ thuộc vào $t$"
    ],
    "a": [
      "B"
    ],
    "explanations": [
      "Sai vì trong chuyển động dừng, các thông số dòng chảy phải không phụ thuộc vào thời gian $t$.",
      "Đúng theo định nghĩa Thủy lực, chuyển động dừng (ổn định) là chuyển động mà các thông số đặc trưng như vận tốc, áp suất và khối lượng riêng tại một vị trí quan sát cố định không đổi theo thời gian $t$.",
      "Sai vì chuyển động dừng không có các thông số nào phụ thuộc vào thời gian $t$.",
      "Sai vì trong chuyển động dừng, các thông số của dòng chảy tại vị trí cố định không phụ thuộc vào thời gian $t$."
    ]
  },
  {
    "n": 42,
    "t": "Ống Ventury là dụng cụ để đo:",
    "i": [],
    "o": [
      "Vận tốc tức thời trong ống",
      "Lưu lượng tức thời trong ống",
      "Lưu lượng trung bình trong ống",
      "Vận tốc trung bình trong ống"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Sai vì ống Ventury không dùng để đo trực tiếp vận tốc tức thời tại một điểm.",
      "Sai vì ống Ventury đo lưu lượng qua ống dựa trên độ chênh áp suất chứ không phải lưu lượng tức thời biến đổi liên tục.",
      "Đúng theo nguyên lý kỹ thuật Thủy lực, ống Ventury là thiết bị đo lưu lượng trung bình qua ống dựa vào chênh lệch áp suất.",
      "Sai vì ống Ventury không đo vận tốc trung bình mà dùng để đo lưu lượng."
    ]
  },
  {
    "n": 43,
    "t": "Hệ số hiệu chỉnh động năng:",
    "i": [],
    "o": [
      "Các đáp án kia đều đúng",
      "Là tỉ số giữa động năng thực và động năng tính theo vận tốc trung bình",
      "Được đưa vào do sự phân bố vận tốc không đều của các phần tử chất lỏng trên một mặt cắt ướt",
      "Có giá trị bằng 2 khi dòng chảy tầng"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đúng vì tất cả các phát biểu B, C và D đều phản ánh đúng bản chất và đặc điểm của hệ số hiệu chỉnh động năng $\\alpha$.",
      "Đúng theo định nghĩa, hệ số hiệu chỉnh động năng $\\alpha$ là tỉ số giữa động năng thực tế và động năng tính theo vận tốc trung bình trên mặt cắt ướt.",
      "Đúng vì $\\alpha$ xuất hiện do sự không đồng đều của phân bố vận tốc phần tử chất lỏng trên mặt cắt ướt.",
      "Đúng vì đối với dòng chảy tầng trong ống tròn, hệ số hiệu chỉnh động năng có giá trị bằng $2$."
    ]
  },
  {
    "n": 44,
    "t": "Trong dòng chất lỏng chuyển động:",
    "i": [],
    "o": [
      "Áp suất phân bố theo qui luật thuỷ tĩnh chỉ trên mặt cắt ướt nơi dòng chảy đều hoặc biến đổi chậm",
      "Áp suất phân bố theo qui luật thuỷ tĩnh trên mọi mặt cắt ướt",
      "Áp suất phân bố theo qui luật thuỷ tĩnh chỉ trên đường dòng",
      "Các đáp án kia đều sai"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đúng theo định nghĩa Thủy lực, áp suất chỉ phân bố theo quy luật thủy tĩnh trên mặt cắt ướt của dòng chảy đều hoặc biến đổi chậm.",
      "Sai vì ở những vùng dòng chảy biến đổi nhanh, gia tốc ly tâm hoặc gia tốc dọc trục làm áp suất không phân bố theo quy luật thủy tĩnh.",
      "Sai vì quy luật thủy tĩnh xét trên mặt cắt ướt chứ không phải chỉ xét riêng trên một đường dòng.",
      "Sai vì đáp án A hoàn toàn chính xác."
    ]
  },
  {
    "n": 45,
    "t": "Tìm câu sai:",
    "i": [],
    "o": [
      "Phương trình Bernuli cho toàn dòng, chất lỏng thực, là $z_{1}\\  + \\ \\frac{p_{1}}{\\gamma}\\  + \\ \\alpha_{1}\\ \\frac{u_{1}^{2}}{2g}\\  = \\ z_{2}\\  + \\ \\frac{p_{2}}{\\gamma}\\  + \\ \\alpha_{2}\\ \\frac{u_{2}^{2}}{2g}\\  + \\ h_{w1 - 2}$",
      "Phương trình Bernuli cho dòng nguyên tố, chất lỏng thực, là $z_{1}\\  + \\ \\frac{p_{1}}{\\gamma}\\  + \\ \\frac{u_{1}^{2}}{2g}\\  = \\ z_{2}\\  + \\ \\frac{p_{2}}{\\gamma}\\  + \\ \\frac{u_{2}^{2}}{2g}\\  + \\ h'_{w1 - 2}$",
      "Phương trình Bernuli cho dòng nguyên tố, chất lỏng lí tưởng là $z_{1}\\  + \\ \\frac{p_{1}}{\\gamma}\\  + \\ \\frac{u_{1}^{2}}{2g}\\  = \\ z_{2}\\  + \\ \\frac{p_{2}}{\\gamma}\\  + \\ \\frac{u_{2}^{2}}{2g}$",
      "Phương trình Bernuli cho toàn dòng, chất lỏng lí tưởng, là $z_{1}\\  + \\ \\frac{p_{1}}{\\gamma}\\  + \\ \\alpha_{1}\\ \\frac{v_{1}^{2}}{2g}\\  = \\ z_{2}\\  + \\ \\frac{p_{2}}{\\gamma}\\  + \\ \\alpha_{2}\\ \\frac{v_{2}^{2}}{2g}$"
    ],
    "a": [
      "A"
    ],
    "explanations": [
      "Đây là câu phát biểu SAI nên là đáp án đúng cho câu hỏi tìm câu sai. Sai ở chỗ phương trình Bernoulli cho toàn dòng chất lỏng thực phải dùng vận tốc trung bình $v$, không phải vận tốc điểm $u$.",
      "Đúng vì đây là phương trình Bernoulli viết cho dòng nguyên tố chất lỏng thực.",
      "Đúng vì đây là phương trình Bernoulli cho dòng nguyên tố chất lỏng lý tưởng (không có tổn thất năng lượng).",
      "Đúng vì đây là phương trình Bernoulli cho toàn dòng chất lỏng lý tưởng với hệ số hiệu chỉnh $\\alpha$ và vận tốc trung bình $v$."
    ]
  },
  {
    "n": 46,
    "t": "Hệ số hiệu chỉnh động lượng được sử dụng trong phương trình:",
    "i": [],
    "o": [
      "Liên tục",
      "Bernoulli của chất lỏng thực",
      "Động lượng cho toàn dòng chảy",
      "Phương trình Euler"
    ],
    "a": [
      "C"
    ],
    "explanations": [
      "Sai vì phương trình liên tục chỉ liên quan đến định luật bảo toàn khối lượng và lưu lượng dòng chảy.",
      "Sai vì phương trình Bernoulli chỉ liên quan đến năng lượng và hệ số hiệu chỉnh động năng $\\alpha$.",
      "Đúng theo lý thuyết Thủy lực, hệ số hiệu chỉnh động lượng $\\beta$ được sử dụng trong phương trình động lượng cho toàn dòng chảy nhằm kể đến sự phân bố vận tốc không đều trên mặt cắt ướt.",
      "Sai vì phương trình Euler áp dụng cho chất lỏng lý tưởng vi phân không chứa hệ số hiệu chỉnh động lượng."
    ]
  }
];
