import { TarotCardData } from '../types/tarot';

/**
 * Bộ dữ liệu 22 lá Ẩn Chính (Major Arcana) cho THE MOONLIGHT TAROT.
 * Mỗi lá bài được biên soạn riêng biệt theo ngữ cảnh xuôi/ngược và từng khía cạnh đời sống.
 */
export const MAJOR_ARCANA_CARDS: TarotCardData[] = [
  {
    id: 0,
    roman: '0',
    nameEn: 'The Fool',
    nameVi: 'Khởi Nguyên Tự Do',
    symbol: 'Người lữ hành bên rìa vách đá, hoa hồng trắng, mặt trời bình minh & chú chó nhỏ',
    element: 'Khí',
    astrology: 'Sao Thiên Vương',
    keywords: ['Khởi đầu mới', 'Niềm tin thuần khiết', 'Bước nhảy can đảm', 'Tâm hồn rộng mở'],
    keywordsReversed: ['Vội vàng thiếu xét', 'Chần chừ do dự', 'Nỗi sợ bước đầu', 'Lơ lửng thiếu neo'],
    uprightMeaning:
      'Con số 0 đại diện cho khoảng không chứa đựng mọi khả năng. The Fool xuất hiện khi bạn đứng trước ngưỡng cửa của một chương mới chưa từng viết trước kịch bản. Điều làm nên sức mạnh của lá bài này không phải sự chuẩn bị hoàn hảo, mà là tâm thế tin tưởng vào trực giác và sẵn sàng học hỏi từ những trải nghiệm đầu tiên.',
    reversedMeaning:
      'Khi The Fool đảo ngược, năng lượng tự do có thể đang trượt sang sự bốc đồng hoặc ngược lại — nỗi sợ khiến bạn chôn chân tại chỗ dù bên trong đã muốn rời đi. Vũ trụ gợi ý bạn hãy nhìn kỹ mặt đất dưới chân một nhịp trước khi bước, phân biệt giữa tiếng gọi chân thật và sự trốn chạy nhất thời.',
    loveMeaning: {
      upright:
        'Tình cảm mở ra với sự trong trẻo, không mang nặng định kiến cũ. Nếu đang độc thân, bạn dễ rung động trước một người mang lại cảm giác nhẹ nhõm và tự nhiên. Trong mối quan hệ hiện tại, cả hai cần thêm những cuộc hẹn hò ngẫu hứng để làm mới nhịp đập.',
      reversed:
        'Sự thiếu cam kết hoặc tâm lý e ngại bị tổn thương khiến mối quan hệ giữ khoảng cách an toàn quá mức. Đừng vội trao gửi hết niềm tin chỉ vì lời hứa đẹp, nhưng cũng đừng đóng chặt cửa lòng vì bóng ma quá khứ.'
    },
    careerMeaning: {
      upright:
        'Thời điểm thuận lợi để thử nghiệm một dự án mới, chuyển hướng học tập hoặc nhận một vai trò chưa từng thử sức. Sự tò mò và tinh thần cầu thị sẽ bù đắp cho những kinh nghiệm bạn chưa kịp tích lũy.',
      reversed:
        'Bạn có thể đang bỏ qua các chi tiết thực tế hoặc kế hoạch chưa đủ vững để triển khai ngay. Hãy rà soát lại nền tảng kỹ năng, ngân sách thời gian và lắng nghe góp ý từ người đi trước.'
    },
    financeMeaning: {
      upright:
        'Một cơ hội tài chính mới hoặc hướng kiếm thu nhập sáng tạo có thể gõ cửa. Hãy giữ sự tỉnh táo cơ bản với các khoản chi ban đầu, nhưng đừng quá khắt khe đến mức bỏ lỡ cơ hội đầu tư cho bản thân.',
      reversed:
        'Cảnh báo nhẹ về những quyết định chi tiêu theo cảm hứng hoặc đầu tư vào lĩnh vực bạn chưa thực sự hiểu rõ. Hãy giữ quỹ dự phòng an toàn trước khi thử nghiệm.'
    },
    healingMeaning: {
      upright:
        'Chữa lành bắt đầu khi bạn cho phép mình buông chiếc ba lô nặng trĩu những kỳ vọng cũ. Hãy đối xử với bản thân như một người mới tập đi: dịu dàng khi vấp ngã và háo hức với từng bước nhỏ.',
      reversed:
        'Bạn đang tự phán xét mình quá khắt khe khi chưa thấy kết quả tức thì. Hãy tha thứ cho những lần thiếu sót trước đây và cho phép mình bắt đầu lại một cách chậm rãi hơn.'
    },
    overviewMeaning: {
      upright:
        'Một làn gió mới đang thổi qua cuộc sống của bạn, mời gọi sự tin tưởng và lòng dũng cảm bước ra khỏi vùng quen thuộc. Con đường chỉ thực sự hiện ra rõ nét sau bước chân đầu tiên.',
      reversed:
        'Bạn đang đứng giữa hai luồng cảm xúc: muốn thay đổi nhưng lại ngại rủi ro. Hãy chọn một bước thử nghiệm nhỏ có thể kiểm soát được thay vì giữ nguyên trạng thái bế tắc.'
    },
    advice: {
      upright: 'Hãy bước đi với trái tim nhẹ nhõm, mang theo sự chân thành và giữ đôi mắt mở rộng trước những điều bất ngờ.',
      reversed: 'Chậm lại một nhịp để kiểm tra la bàn nội tâm; can đảm thật sự luôn đi cùng sự tỉnh táo.'
    }
  },
  {
    id: 1,
    roman: 'I',
    nameEn: 'The Magician',
    nameVi: 'Nhà Giả Kim Ý Chí',
    symbol: 'Biểu tượng vô cực, bàn tay chỉ trời và đất, bốn bảo vật nguyên tố trên bàn',
    element: 'Khí',
    astrology: 'Sao Thủy',
    keywords: ['Hiện thực hóa', 'Tài năng sẵn có', 'Tập trung ý chí', 'Chủ động kiến tạo'],
    keywordsReversed: ['Phân tán năng lượng', 'Hoài nghi bản thân', 'Thiếu nhất quán', 'Lệch hướng'],
    uprightMeaning:
      'The Magician khẳng định mọi công cụ cần thiết — trí tuệ, cảm xúc, đam mê và nguồn lực thực tế — đều đã nằm sẵn trong tay bạn. Đây là lúc chuyển từ suy nghĩ sang hành động có chủ đích, nối liền ý tưởng trên cao với kết quả cụ thể trên mặt đất.',
    reversedMeaning:
      'Năng lượng sáng tạo của bạn đang bị rò rỉ vì đa nhiệm quá mức hoặc thiếu tự tin vào năng lực thật của mình. Đôi khi lá ngược cũng nhắc nhở hãy cẩn trọng trước những lời thuyết phục hào nhoáng thiếu thực chất.',
    loveMeaning: {
      upright:
        'Sức hút cá nhân tăng cao nhờ sự tự tin và khả năng giao tiếp tinh tế. Đây là giai đoạn bạn có thể chủ động bày tỏ cảm xúc hoặc cùng đối phương thắp lại sự kết nối bằng hành động chân thành.',
      reversed:
        'Có dấu hiệu thiếu minh bạch trong lời nói hoặc sự gượng ép để gây ấn tượng. Tình cảm bền vững cần sự thành thật hơn là những màn trình diễn khéo léo.'
    },
    careerMeaning: {
      upright:
        'Khả năng thuyết trình, đàm phán, học nhanh và giải quyết vấn đề đang ở đỉnh cao. Hãy chủ động đề xuất ý tưởng hoặc bắt tay hoàn thiện sản phẩm bạn ấp ủ.',
      reversed:
        'Ý tưởng nhiều nhưng khâu thực thi bị đứt đoạn vì thiếu tập trung. Hãy chọn một mục tiêu cốt lõi nhất trong tuần này và dồn toàn lực vào nó.'
    },
    financeMeaning: {
      upright:
        'Bạn có đủ nhạy bén để biến kỹ năng chuyên môn thành dòng thu nhập thực tế. Việc thương lượng đãi ngộ hoặc tối ưu hóa các nguồn lực hiện có sẽ mang lại tín hiệu tích cực.',
      reversed:
        'Hãy tránh các lời mời gọi lợi nhuận nhanh hoặc cách quản lý tiền bạc thiếu ghi chép rõ ràng. Kiểm tra kỹ các điều khoản trước khi ký kết.'
    },
    healingMeaning: {
      upright:
        'Bạn không phải nạn nhân thụ động của hoàn cảnh; bạn có quyền chọn cách đáp lại mọi tình huống bằng nhận thức mới và thói quen chăm sóc bản thân kỷ luật hơn.',
      reversed:
        'Cảm giác bất lực hiện tại phần lớn đến từ việc tự nói những lời hạ thấp giá trị của chính mình. Hãy thu hồi sự chú ý khỏi nỗi lo và đặt lại vào một hành động nhỏ bạn làm chủ được.'
    },
    overviewMeaning: {
      upright:
        'Khoảng thời gian rực rỡ cho sự chủ động, sáng tạo và biến ước muốn thành hình hài rõ nét. Ý chí của bạn đang có sức nặng đáng kể.',
      reversed:
        'Năng lực của bạn chưa mất đi, chỉ đang chờ được sắp xếp lại cho gọn gàng và trung thực với mục tiêu thật sự.'
    },
    advice: {
      upright: 'Đừng chờ thêm dấu hiệu bên ngoài; hãy bắt đầu với những gì bạn đang có ngay hôm nay.',
      reversed: 'Cắt bớt những đầu việc gây nhiễu và kiểm tra lại động cơ thật đằng sau lựa chọn của bạn.'
    }
  },
  {
    id: 2,
    roman: 'II',
    nameEn: 'The High Priestess',
    nameVi: 'Nữ Tư Tế Trực Giác',
    symbol: 'Hai cột đền B & J, tấm màn lựu, cuộn kinh Tora và vầng trăng khuyết dưới chân',
    element: 'Nước',
    astrology: 'Mặt Trăng',
    keywords: ['Trực giác sâu sắc', 'Sự tĩnh lặng', 'Tri thức ẩn giấu', 'Lắng nghe nội tâm'],
    keywordsReversed: ['Bỏ qua linh cảm', 'Bồn chồn ồn ào', 'Bí mật bị phơi bày', 'Mất kết nối'],
    uprightMeaning:
      'Ngồi giữa ranh giới ánh sáng và bóng tối, The High Priestess không vội vàng hành động. Bà nhắc rằng câu trả lời bạn tìm kiếm không nằm ở sự phân tích ồn ào bên ngoài, mà ở tiếng nói khẽ khàng trong khoảnh khắc bạn chịu ngồi yên.',
    reversedMeaning:
      'Lá bài ngược cho thấy bạn có thể đang phớt lờ tín hiệu trực giác rõ ràng để chạy theo ý kiến số đông, hoặc để cảm xúc dồn nén quá lâu tạo nên sự căng thẳng âm ỉ.',
    loveMeaning: {
      upright:
        'Một sự kết nối tinh tế, sâu lắng, đôi khi chưa cần nói thành lời. Nếu mối quan hệ còn nhiều điều chưa rõ, hãy quan sát cử chỉ và cảm nhận sự an toàn bên trong mình thay vì ép buộc câu trả lời ngay.',
      reversed:
        'Có những điều chưa được chia sẻ thẳng thắn giữa hai người, hoặc bạn đang tự thuyết phục mình tin vào điều không đúng với cảm nhận thật.'
    },
    careerMeaning: {
      upright:
        'Hãy nghiên cứu kỹ, quan sát bối cảnh và giữ kín kế hoạch cho đến khi chín muồi. Trực giác nghề nghiệp sẽ giúp bạn nhận ra cơ hội hoặc rủi ro mà số liệu chưa nói hết.',
      reversed:
        'Môi trường làm việc có thể xuất hiện tin đồn hoặc thiếu thông tin minh bạch. Đừng vội chia sẻ bí mật công việc và hãy xác minh dữ kiện trước khi phản hồi.'
    },
    financeMeaning: {
      upright:
        'Thích hợp để âm thầm tích lũy, đọc kỹ báo cáo hoặc học hỏi kiến thức tài chính mới hơn là công khai các bước đi lớn.',
      reversed:
        'Có chi tiết ẩn trong hợp đồng hoặc thói quen chi tiêu vô thức cần được rà soát lại dưới ánh sáng lý trí.'
    },
    healingMeaning: {
      upright:
        'Không gian yên tĩnh, thiền định, viết nhật ký giấc mơ hoặc dành một buổi tối không thiết bị điện tử sẽ mở khóa nguồn năng lượng phục hồi rất mạnh mẽ.',
      reversed:
        'Tâm trí đang quá tải vì tiếp nhận quá nhiều tiếng ồn và cảm xúc của người khác. Hãy thiết lập ranh giới năng lượng dịu dàng cho chính mình.'
    },
    overviewMeaning: {
      upright:
        'Thời điểm của sự quan sát tinh tế và trưởng thành thầm lặng. Những gì đang ủ mầm dưới bề mặt cần được bảo vệ bằng sự kiên nhẫn.',
      reversed:
        'Đã đến lúc lắng nghe lại điều bạn thực sự biết bên trong, thay vì tiếp tục tìm kiếm sự xác nhận từ bên ngoài.'
    },
    advice: {
      upright: 'Tin vào cảm giác đầu tiên đầy điềm tĩnh của bạn; sự im lặng lúc này chứa nhiều minh triết hơn vạn lời giải thích.',
      reversed: 'Tạm lùi khỏi sự náo nhiệt và thành thật thừa nhận điều trực giác đã nhắc bạn từ lâu.'
    }
  },
  {
    id: 3,
    roman: 'III',
    nameEn: 'The Empress',
    nameVi: 'Nữ Hoàng Phì Nhiêu',
    symbol: 'Vương miện mười hai ngôi sao, cánh đồng lúa mì, biểu tượng sao Kim và dòng suối xanh',
    element: 'Đất',
    astrology: 'Sao Kim',
    keywords: ['Nuôi dưỡng', 'Sáng tạo nở hoa', 'Sự đủ đầy', 'Dịu dàng cảm xúc'],
    keywordsReversed: ['Kiệt sức vì cho đi', 'Bế tắc sáng tạo', 'Quá bảo bọc', 'Bỏ bê bản thân'],
    uprightMeaning:
      'The Empress là hiện thân của sự sống sinh sôi, vẻ đẹp tự nhiên và tình yêu thương vô điều kiện. Mọi hạt giống bạn chăm chút bằng sự kiên nhẫn đang bước vào mùa đơm hoa, đồng thời nhắc bạn tận hưởng những niềm vui giản dị của giác quan.',
    reversedMeaning:
      'Khi đảo ngược, nguồn suối nuôi dưỡng có dấu hiệu cạn dần vì bạn mải chăm lo cho thế giới xung quanh mà quên tưới tắm cho chính khu vườn nội tâm của mình.',
    loveMeaning: {
      upright:
        'Tình yêu ấm áp, bao dung và giàu tính chăm sóc. Mối quan hệ dễ đón nhận sự gắn bó sâu sắc hơn, những cuộc trò chuyện dịu dàng hoặc tin vui liên quan đến gia đình.',
      reversed:
        'Sự hy sinh một chiều hoặc thái độ kiểm soát nhân danh quan tâm dễ khiến đối phương ngột ngạt. Hãy trả lại không gian tự do và chăm sóc lại cảm xúc của chính bạn.'
    },
    careerMeaning: {
      upright:
        'Sức sáng tạo dồi dào, đặc biệt thuận lợi trong nghệ thuật, thiết kế, giáo dục, chăm sóc khách hàng và xây dựng thương hiệu có chiều sâu cảm xúc.',
      reversed:
        'Bạn có thể đang cảm thấy cạn ý tưởng hoặc kiệt lực vì ôm đồm quá nhiều trách nhiệm nuôi dưỡng tập thể. Một kỳ nghỉ ngắn sẽ giúp cảm hứng trở lại.'
    },
    financeMeaning: {
      upright:
        'Dòng tiền lưu thông êm ả, thành quả từ công sức dài hạn bắt đầu sinh lời. Phù hợp để đầu tư vào chất lượng sống và sức khỏe bền vững.',
      reversed:
        'Xu hướng nuông chiều cảm xúc bằng mua sắm quá tay hoặc lo lắng thái quá về vật chất. Hãy quay lại chăm chút những giá trị cốt lõi không tốn kém.'
    },
    healingMeaning: {
      upright:
        'Kết nối với thiên nhiên, nấu một bữa ăn ấm nóng, chăm sóc cơ thể và ôm ấp đứa trẻ bên trong bằng sự dịu dàng không phán xét.',
      reversed:
        'Cơ thể đang gửi tín hiệu cần được nghỉ ngơi thật sự. Đừng cảm thấy có lỗi khi nói "không" để bảo vệ giấc ngủ và sự bình yên của mình.'
    },
    overviewMeaning: {
      upright:
        'Một chu kỳ màu mỡ, ấm áp và thuận tự nhiên. Điều bạn kiên trì vun trồng đang dần cho quả ngọt.',
      reversed:
        'Hãy quay về làm người làm vườn cho chính mình trước khi tiếp tục che chở cho người khác.'
    },
    advice: {
      upright: 'Nuôi dưỡng những gì khiến tâm hồn bạn nở hoa và đừng ngại đón nhận sự tử tế của cuộc sống.',
      reversed: 'Dành sự chăm sóc đầu tiên trong ngày cho cơ thể và cảm xúc của chính bạn.'
    }
  },
  {
    id: 4,
    roman: 'IV',
    nameEn: 'The Emperor',
    nameVi: 'Hoàng Đế Trật Tự',
    symbol: 'Ngai đá chạm đầu cừu, quyền trượng Ankh, áo giáp và dãy núi sừng sững phía sau',
    element: 'Lửa',
    astrology: 'Bạch Dương',
    keywords: ['Kỷ luật vững vàng', 'Cấu trúc rõ ràng', 'Che chở trách nhiệm', 'Bản lĩnh lãnh đạo'],
    keywordsReversed: ['Cứng nhắc kiểm soát', 'Áp lực quyền uy', 'Thiếu kỷ luật', 'Khó linh hoạt'],
    uprightMeaning:
      'The Emperor mang đến bộ khung vững chãi để biến những giấc mơ của The Empress thành công trình bền lâu. Đây là lá bài của ranh giới rõ ràng, tư duy chiến lược, trách nhiệm và sự bảo vệ đáng tin cậy.',
    reversedMeaning:
      'Khi đảo ngược, cấu trúc có nguy cơ hóa thành chiếc lồng cứng nhắc, hoặc ngược lại là sự thiếu tổ chức khiến bạn cảm thấy mất kiểm soát trước các vấn đề thực tế.',
    loveMeaning: {
      upright:
        'Mối quan hệ đề cao sự chung thủy, cam kết lâu dài và hành động bảo vệ thiết thực hơn lời nói hoa mỹ. Cần cân bằng giữa trách nhiệm và sự mềm mại.',
      reversed:
        'Tranh giành cái tôi, sự gia trưởng hoặc né tránh bày tỏ cảm xúc yếu mềm đang tạo khoảng cách. Tình yêu không phải chiến trường để phân thắng thua.'
    },
    careerMeaning: {
      upright:
        'Tuyệt vời cho việc lập kế hoạch dài hạn, quản trị dự án, xây dựng quy trình và khẳng định uy tín chuyên môn trước cấp trên hoặc đối tác.',
      reversed:
        'Bạn có thể gặp áp lực từ một người quản lý khó tính hoặc chính mình đang quá cầu toàn, khó ủy quyền cho người khác.'
    },
    financeMeaning: {
      upright:
        'Tài chính ổn định nhờ kỷ luật ngân sách, quản trị rủi ro tốt và tầm nhìn đầu tư có nguyên tắc.',
      reversed:
        'Kế hoạch chi tiêu lỏng lẻo hoặc quá khắt khe đến mức căng thẳng. Hãy lập lại bảng phân bổ tài chính thực tế và khả thi.'
    },
    healingMeaning: {
      upright:
        'Thiết lập nhịp sinh hoạt đều đặn, ranh giới lành mạnh và giữ lời hứa với chính bản thân sẽ mang lại cảm giác an toàn sâu sắc.',
      reversed:
        'Buông bớt nhu cầu phải kiểm soát mọi biến số. Sức mạnh thật sự vẫn còn nguyên ngay cả khi bạn cho phép mình linh hoạt.'
    },
    overviewMeaning: {
      upright:
        'Giai đoạn đòi hỏi sự chín chắn, quyết đoán và sắp xếp lại cuộc sống theo trật tự rõ ràng.',
      reversed:
        'Cân nhắc xem đâu là nguyên tắc bảo vệ bạn và đâu là sự cố chấp đang làm bạn mệt mỏi.'
    },
    advice: {
      upright: 'Đứng vững trên giá trị cốt lõi của mình, đặt ranh giới rõ ràng và hành động nhất quán.',
      reversed: 'Thay sự kiểm soát căng thẳng bằng đối thoại mềm dẻo và kế hoạch từng bước thực tế.'
    }
  },
  {
    id: 5,
    roman: 'V',
    nameEn: 'The Hierophant',
    nameVi: 'Hiền Triết Truyền Thừa',
    symbol: 'Hai chiếc chìa khóa bắt chéo, ba tầng vương miện, hai học trò lắng nghe trước điện thờ',
    element: 'Đất',
    astrology: 'Kim Ngưu',
    keywords: ['Tri thức truyền thống', 'Người dẫn đường', 'Giá trị đạo đức', 'Học hỏi bài bản'],
    keywordsReversed: ['Phá vỡ khuôn mẫu', 'Tư duy độc lập', 'Nghi ngờ giáo điều', 'Con đường riêng'],
    uprightMeaning:
      'The Hierophant đại diện cho dòng chảy minh triết được trao truyền qua nhiều thế hệ, cho việc học tập có hệ thống, các cam kết thiêng liêng và sự dẫn dắt của một người thầy đáng kính.',
    reversedMeaning:
      'Lá ngược mời bạn đặt câu hỏi với những quy tắc cũ kỹ không còn phù hợp với tâm hồn hiện tại. Đây không phải sự nổi loạn vô cớ, mà là nhu cầu tìm chân lý sống động của riêng bạn.',
    loveMeaning: {
      upright:
        'Tình cảm hướng tới sự nghiêm túc, tôn trọng gia đình, cùng chung hệ giá trị sống hoặc tiến tới cam kết chính thức.',
      reversed:
        'Mối quan hệ cần thoát khỏi những khuôn mẫu "phải thế này mới đúng" từ người ngoài để lắng nghe nhịp điệu thật của hai người.'
    },
    careerMeaning: {
      upright:
        'Thuận lợi cho việc học nâng cao, thi cử, lấy chứng chỉ, làm việc trong tổ chức uy tín hoặc nhận cố vấn từ người giàu kinh nghiệm.',
      reversed:
        'Cách làm truyền thống đang bó hẹp sự sáng tạo của bạn. Hãy thử phương pháp mới hoặc tìm một môi trường cởi mở hơn.'
    },
    financeMeaning: {
      upright:
        'Ưu tiên các kênh tích lũy an toàn, minh bạch, tuân thủ pháp lý và tham khảo ý kiến chuyên gia tài chính đáng tin cậy.',
      reversed:
        'Đừng đầu tư chỉ vì "ai cũng làm vậy". Hãy tự tìm hiểu bản chất dòng tiền thay vì làm theo lời khuyên sáo rỗng.'
    },
    healingMeaning: {
      upright:
        'Tìm về một cộng đồng lành mạnh, một cuốn sách triết lý hoặc nghi thức sống có ý nghĩa giúp neo giữ tâm trí.',
      reversed:
        'Giải phóng bản thân khỏi những niềm tin giới hạn được cấy vào từ thời thơ ấu để viết lại bộ quy tắc sống cho chính mình.'
    },
    overviewMeaning: {
      upright:
        'Sự vững tâm đến từ việc tôn trọng nền tảng, giữ chữ tín và không ngừng học hỏi có chiều sâu.',
      reversed:
        'Đã đến lúc chọn con đường chân thật với lương tâm mình hơn là chiều lòng kỳ vọng khuôn sáo.'
    },
    advice: {
      upright: 'Khiêm tốn học hỏi từ những người đi trước và giữ vững phẩm giá trong mọi lựa chọn.',
      reversed: 'Giữ lại tinh hoa của truyền thống nhưng dũng cảm bước ra khỏi chiếc áo đã chật.'
    }
  },
  {
    id: 6,
    roman: 'VI',
    nameEn: 'The Lovers',
    nameVi: 'Sự Giao Hòa Trái Tim',
    symbol: 'Thiên thần ban phước dưới mặt trời, cây sự sống và cây tri thức, hai tâm hồn đối diện',
    element: 'Khí',
    astrology: 'Song Tử',
    keywords: ['Kết nối sâu sắc', 'Lựa chọn từ trái tim', 'Hài hòa đối cực', 'Sự đồng điệu'],
    keywordsReversed: ['Phân vân ngã rẽ', 'Lệch nhịp giá trị', 'Tự mâu thuẫn', 'Thiếu cam kết'],
    uprightMeaning:
      'Vượt xa ý nghĩa tình yêu đôi lứa đơn thuần, The Lovers nói về sự lựa chọn có ý thức — khi lý trí và trái tim đồng ý nắm tay nhau đi về một hướng. Mọi mối quan hệ chân thành đều bắt đầu từ sự hòa hợp với chính bản thể của bạn.',
    reversedMeaning:
      'Sự giằng co nội tâm hoặc một quyết định được đưa ra vì sợ cô đơn thay vì xuất phát từ giá trị thật đang khiến năng lượng bị chia rẽ.',
    loveMeaning: {
      upright:
        'Sự rung động hai chiều chân thành, thấu hiểu sâu và mong muốn đồng hành lâu dài. Hai người có thể tìm thấy điểm chung tuyệt đẹp sau những khác biệt.',
      reversed:
        'Giao tiếp lệch pha hoặc sự xuất hiện của lựa chọn khiến bạn phân tâm. Cần một cuộc nói chuyện thành thật để xem cả hai còn nhìn cùng một hướng hay không.'
    },
    careerMeaning: {
      upright:
        'Hợp tác ăn ý với cộng sự, tìm thấy công việc chạm đúng đam mê hoặc đứng trước cơ hội chọn hướng đi nghề nghiệp phù hợp nhất với con người bạn.',
      reversed:
        'Môi trường hoặc vai trò hiện tại đang đi ngược lại giá trị cá nhân, gây cảm giác làm việc chỉ để đối phó.'
    },
    financeMeaning: {
      upright:
        'Các thỏa thuận hợp tác song phương minh bạch mang lại lợi ích hài hòa cho cả hai phía.',
      reversed:
        'Tránh để cảm xúc chi phối quyết định tiền bạc chung; hãy làm rõ trách nhiệm tài chính trước khi góp vốn hay cho vay.'
    },
    healingMeaning: {
      upright:
        'Chấp nhận cả phần ánh sáng lẫn phần tổn thương trong mình. Khi bạn không còn tự chiến tranh với bản thân, sự bình an tự nhiên trở lại.',
      reversed:
        'Bạn đang tự trách mình vì một lựa chọn trong quá khứ. Hãy hiểu rằng tại thời điểm ấy, bạn đã chọn điều tốt nhất mình biết.'
    },
    overviewMeaning: {
      upright:
        'Điểm giao của những lựa chọn quan trọng bằng cả tình yêu và sự tỉnh thức.',
      reversed:
        'Chấm dứt sự nửa vời bằng cách hỏi thẳng mình: điều gì thực sự xứng đáng với lòng trung thành của bạn?'
    },
    advice: {
      upright: 'Chọn điều khiến bạn tôn trọng chính mình khi nhìn lại sau này, không phải điều dễ dãi nhất lúc này.',
      reversed: 'Thống nhất nội tâm trước khi yêu cầu sự rõ ràng từ người khác.'
    }
  },
  {
    id: 7,
    roman: 'VII',
    nameEn: 'The Chariot',
    nameVi: 'Chiến Xa Tiến Bước',
    symbol: 'Cỗ xe đá dưới vòm sao, hai nhân sư đen trắng và vương miện nguyệt quế',
    element: 'Nước',
    astrology: 'Cự Giải',
    keywords: ['Bứt phá tiến lên', 'Làm chủ hướng đi', 'Kiên định mục tiêu', 'Chiến thắng nội lực'],
    keywordsReversed: ['Mất phương hướng', 'Chạy quá nhanh', 'Xung đột nội tâm', 'Trì trệ tạm thời'],
    uprightMeaning:
      'Hai nhân sư đen và trắng tượng trưng cho hai luồng cảm xúc trái ngược mà người cầm cương phải điều phối cùng tiến về một phía. The Chariot báo hiệu bước tiến mạnh mẽ nhờ ý chí tập trung và sự tự chủ đáng nể.',
    reversedMeaning:
      'Chiếc xe đang lao đi khi bánh lái chưa thẳng, hoặc bạn đang ép bản thân chạy nước rút dù động cơ bên trong đã cần bảo dưỡng.',
    loveMeaning: {
      upright:
        'Mối quan hệ có bước tiến rõ ràng, một chuyến đi chung hoặc quyết tâm cùng nhau vượt qua trở ngại khoảng cách.',
      reversed:
        'Một người muốn đi quá nhanh trong khi người kia còn e dè, hoặc cái tôi cố chấp đang kéo lệch hướng gắn kết.'
    },
    careerMeaning: {
      upright:
        'Giai đoạn bứt tốc, hoàn thành cột mốc quan trọng, thăng tiến hoặc cạnh tranh lành mạnh bằng năng lực thực sự.',
      reversed:
        'Dự án có thể chậm tiến độ vì thiếu phối hợp giữa các bên. Hãy dừng lại điều chỉnh lộ trình thay vì cố tăng tốc mù quáng.'
    },
    financeMeaning: {
      upright:
        'Kiểm soát tốt mục tiêu tài chính như mua phương tiện, tiết kiệm cho kế hoạch lớn hoặc thúc đẩy doanh số.',
      reversed:
        'Chi phí phát sinh ngoài dự tính hoặc tâm lý nóng vội muốn gỡ gạc nhanh dễ dẫn tới sai số.'
    },
    healingMeaning: {
      upright:
        'Vượt qua giai đoạn trì trệ bằng hành động dứt khoát. Bạn mạnh mẽ và bền bỉ hơn rất nhiều so với nỗi lo từng nghĩ.',
      reversed:
        'Đừng nhầm lẫn giữa bận rộn và tiến bộ. Nghỉ dừng trạm không phải là thất bại mà là cách giữ hành trình đi xa.'
    },
    overviewMeaning: {
      upright:
        'Đà tiến triển mạnh mẽ đang ủng hộ bạn, miễn là bạn giữ vững tay lái và rõ ràng về đích đến.',
      reversed:
        'Cân chỉnh lại nhịp độ để không đánh mất sự bình yên trên đường chinh phục mục tiêu.'
    },
    advice: {
      upright: 'Tập trung ánh nhìn về phía trước, điều hòa cảm xúc đối lập và kiên trì giữ vững tay cương.',
      reversed: 'Kiểm tra lại điểm đến trước khi tiếp tục đạp ga.'
    }
  },
  {
    id: 8,
    roman: 'VIII',
    nameEn: 'Strength',
    nameVi: 'Sức Mạnh Dịu Êm',
    symbol: 'Người phụ nữ đội vòng hoa, biểu tượng vô cực và bàn tay dịu dàng đặt lên sư tử',
    element: 'Lửa',
    astrology: 'Sư Tử',
    keywords: ['Bản lĩnh mềm mại', 'Kiên nhẫn bao dung', 'Làm chủ bản năng', 'Can đảm thầm lặng'],
    keywordsReversed: ['Tự ti mệt mỏi', 'Nóng nảy mất bình tĩnh', 'Kiệt sức cảm xúc', 'Nghi ngờ nội lực'],
    uprightMeaning:
      'Sức mạnh đích thực trong Tarot không dùng xích sắt để khuất phục con sư tử, mà dùng sự điềm tĩnh và lòng trắc ẩn để cảm hóa nó. Lá bài tôn vinh khả năng giữ vững trái tim ấm áp giữa những thử thách gai góc.',
    reversedMeaning:
      'Khi nguồn dự trữ kiên nhẫn suy giảm, bạn dễ tự trách mình yếu đuối hoặc để cơn giận, nỗi bất an lấn át sự sáng suốt vốn có.',
    loveMeaning: {
      upright:
        'Tình yêu trưởng thành với sự kiên nhẫn, lắng nghe và chữa lành những tổn thương cũ cho nhau bằng sự tôn trọng sâu sắc.',
      reversed:
        'Sự ghen tuông âm ỉ, tự ti hoặc phản ứng phòng vệ quá mức đang làm tổn thương bầu không khí dịu dàng của hai người.'
    },
    careerMeaning: {
      upright:
        'Bạn xử lý khéo léo những tình huống khó, khách hàng kỹ tính hoặc áp lực dài hơi nhờ phong thái điềm đạm và sức bền tinh thần.',
      reversed:
        'Áp lực kéo dài khiến bạn mất hứng thú hoặc dễ cáu gắt. Hãy chia nhỏ khối lượng việc và cho phép mình thở.'
    },
    financeMeaning: {
      upright:
        'Kiên định với chiến lược tích lũy dài hạn, không bị tâm lý đám đông hay biến động ngắn hạn làm dao động.',
      reversed:
        'Cần kiểm soát những cơn chi tiêu để giải tỏa căng thẳng tinh thần.'
    },
    healingMeaning: {
      upright:
        'Một lá bài chữa lành tuyệt đẹp: hãy đối diện với nỗi sợ hay cơn giận của bản thân bằng thái độ ôm ấp thay vì đàn áp.',
      reversed:
        'Bạn đã gồng mình mạnh mẽ quá lâu rồi. Cho phép bản thân được tựa vào ai đó hoặc nghỉ ngơi không phải là yếu đuối.'
    },
    overviewMeaning: {
      upright:
        'Sự mềm mại kiên cường sẽ giúp bạn đi qua thử thách một cách thanh lịch và vững vàng.',
      reversed:
        'Hãy nạp lại năng lượng trước khi tiếp tục gánh vác những kỳ vọng nặng nề.'
    },
    advice: {
      upright: 'Kiên nhẫn và dịu dàng chính là sức mạnh bền bỉ nhất lúc này.',
      reversed: 'Thôi gồng mình; hãy chăm sóc lại trái tim đang mỏi mệt trước tiên.'
    }
  },
  {
    id: 9,
    roman: 'IX',
    nameEn: 'The Hermit',
    nameVi: 'Ẩn Sĩ Đèn Lồng',
    symbol: 'Người hiền triết trên đỉnh núi tuyết, tay cầm đèn lồng ngôi sao sáu cánh và gậy gỗ',
    element: 'Đất',
    astrology: 'Xử Nữ',
    keywords: ['Chiêm nghiệm nội tâm', 'Ánh sáng tự thân', 'Khoảng lặng cần thiết', 'Trí tuệ chín muồi'],
    keywordsReversed: ['Cô lập thu mình', 'Sợ đối diện cô đơn', 'Tách rời thực tế', 'Hoài niệm quá mức'],
    uprightMeaning:
      'Sau những chặng đường sôi nổi, The Hermit tự nguyện bước lên đỉnh núi yên tĩnh — không phải để chạy trốn thế giới, mà để chiếc đèn lồng trí tuệ bên trong soi rõ bước đi tiếp theo. Chỉ soi được một đoạn ngắn trước chân thôi, nhưng đủ sáng để không lạc lối.',
    reversedMeaning:
      'Ranh giới giữa tĩnh tâm lành mạnh và cô lập bản thân đang bị xóa nhòa. Hoặc ngược lại, bạn đang lấp đầy lịch trình để khỏi phải đối diện với câu hỏi bên trong.',
    loveMeaning: {
      upright:
        'Cần khoảng không gian riêng để hiểu rõ mình thực sự muốn gì trong tình cảm. Mối quan hệ lành mạnh tôn trọng cả sự gắn kết lẫn khoảng trời riêng.',
      reversed:
        'Sự lạnh nhạt, tự rút vào vỏ ốc không lời giải thích khiến người thương cảm thấy bị bỏ rơi. Hãy mở lòng chia sẻ thay vì im lặng kéo dài.'
    },
    careerMeaning: {
      upright:
        'Phù hợp cho nghiên cứu chuyên sâu, viết lách, học tập độc lập, đánh giá lại định hướng nghề nghiệp và hoàn thiện chất lượng công việc.',
      reversed:
        'Làm việc đơn độc quá lâu khiến bạn bỏ lỡ góc nhìn mới. Hãy kết nối lại với đồng nghiệp hoặc tìm một người cố vấn.'
    },
    financeMeaning: {
      upright:
        'Tạm dừng các khoản chi phô trương, rà soát thói quen tài chính và sống tối giản để tích lũy sự an tâm.',
      reversed:
        'Nỗi lo tài chính âm thầm gặm nhấm nhưng bạn lại ngại tìm kiếm lời khuyên hoặc trao đổi thẳng thắn với người thân.'
    },
    healingMeaning: {
      upright:
        'Khoảng thời gian quý giá để ở một mình mà không thấy cô đơn, đọc sách, đi dạo chậm và đối thoại trung thực với chính mình.',
      reversed:
        'Đừng để nỗi buồn biến thành bức tường ngăn cách bạn với những bàn tay đang muốn chìa ra giúp đỡ.'
    },
    overviewMeaning: {
      upright:
        'Câu trả lời đang nằm ở chiều sâu suy tư và sự điềm tĩnh, không phải ở tốc độ bên ngoài.',
      reversed:
        'Đã đến lúc bước xuống núi, chia sẻ ánh sáng bạn tìm được và kết nối lại với nhịp sống quanh mình.'
    },
    advice: {
      upright: 'Cho phép mình một khoảng lặng đủ sâu để nghe rõ tiếng nói chân thật nhất của bản thân.',
      reversed: 'Bước ra khỏi sự thu mình và cho phép sự ấm áp từ thế giới chạm vào bạn.'
    }
  },
  {
    id: 10,
    roman: 'X',
    nameEn: 'Wheel of Fortune',
    nameVi: 'Bánh Xe Vận Mệnh',
    symbol: 'Bánh xe xoay giữa bốn sinh vật linh thiêng ở bốn góc mây trời',
    element: 'Lửa',
    astrology: 'Sao Mộc',
    keywords: ['Bước ngoặt chu kỳ', 'Cơ hội bất ngờ', 'Dòng chảy thay đổi', 'Thích nghi linh hoạt'],
    keywordsReversed: ['Chậm nhịp xoay chuyển', 'Chống cự thay đổi', 'Biến động bất ngờ', 'Lặp lại bài học'],
    uprightMeaning:
      'Wheel of Fortune nhắc về quy luật chuyển động không ngừng của vũ trụ: không có mùa đông nào kéo dài mãi, và mọi bước ngoặt đều mang theo cơ hội tái cân bằng. Những sự kiện tưởng như ngẫu nhiên lúc này thường mở ra cánh cửa mới.',
    reversedMeaning:
      'Khi bánh xe xoay ngược chiều kỳ vọng, sự kháng cự càng làm ta mệt mỏi. Có thể một bài học cũ đang quay lại để bạn giải quyết dứt điểm thay vì né tránh.',
    loveMeaning: {
      upright:
        'Một cuộc gặp gỡ tình cờ thú vị, hoặc bước chuyển tích cực giúp mối quan hệ thoát khỏi lối mòn cũ.',
      reversed:
        'Những mô thức lặp đi lặp lại trong tình cảm cần được nhận diện. Thay đổi cách phản ứng của chính mình sẽ làm xoay chuyển cục diện.'
    },
    careerMeaning: {
      upright:
        'Thời vận khởi sắc, cơ hội mới bất ngờ xuất hiện hoặc bối cảnh thị trường xoay theo hướng có lợi nếu bạn nhanh nhạy nắm bắt.',
      reversed:
        'Kế hoạch gặp trục trặc ngoài ý muốn hoặc chậm tiến độ. Đây là lúc cần phương án dự phòng linh hoạt thay vì đổ lỗi cho hoàn cảnh.'
    },
    financeMeaning: {
      upright:
        'Dòng tiền có chuyển biến đáng chú ý, cơ hội gia tăng thu nhập từ những kết nối hoặc thời điểm thuận lợi.',
      reversed:
        'Biến động thu chi bất thường nhắc bạn không nên đặt toàn bộ kỳ vọng vào một nguồn duy nhất hoặc đầu cơ may rủi.'
    },
    healingMeaning: {
      upright:
        'Chấp nhận tính vô thường của cảm xúc. Dù hôm nay lòng bạn đang nặng hay nhẹ, mọi trạng thái đều đang chuyển động sang trang mới.',
      reversed:
        'Nhận ra vòng lặp suy nghĩ khiến bạn mắc kẹt để bước ra khỏi tâm bão, đứng vào tâm trục tĩnh lặng của bánh xe.'
    },
    overviewMeaning: {
      upright:
        'Một vòng xoay mới đang mở ra; hãy giữ tâm thế cởi mở để đón lấy làn gió đổi thay.',
      reversed:
        'Sự bình tĩnh giữa biến động sẽ biến thử thách tạm thời thành bàn đạp vững chắc.'
    },
    advice: {
      upright: 'Uyển chuyển thuận theo dòng chảy mới và sẵn sàng đón nhận cơ hội khi cánh cửa mở ra.',
      reversed: 'Giữ tâm vững tại trục giữa của bánh xe; đừng để biến cố bên ngoài làm bạn đánh mất sự điềm tĩnh.'
    }
  },
  {
    id: 11,
    roman: 'XI',
    nameEn: 'Justice',
    nameVi: 'Cán Cân Công Minh',
    symbol: 'Thanh kiếm thẳng đứng, chiếc cân vàng thăng bằng và tấm rèm đỏ uy nghiêm',
    element: 'Khí',
    astrology: 'Thiên Bình',
    keywords: ['Công bằng minh bạch', 'Nhân quả rõ ràng', 'Quyết định lý trí', 'Sự thật sáng tỏ'],
    keywordsReversed: ['Thiên vị chủ quan', 'Né tránh trách nhiệm', 'Bất cân xứng', 'Thiếu minh bạch'],
    uprightMeaning:
      'Justice kêu gọi cái nhìn khách quan, trung thực tuyệt đối với bản thân và người khác. Những nỗ lực bạn gieo trồng trước đây đang trả về kết quả tương xứng, đồng thời mọi hồ sơ, thỏa thuận hay quyết định đều cần dựa trên sự thật rõ ràng.',
    reversedMeaning:
      'Cán cân đang nghiêng vì định kiến, sự tự dối mình hoặc cảm giác bị đối xử thiếu công bằng. Trước khi phán xét bên ngoài, hãy kiểm tra xem bạn đã công bằng với chính mình chưa.',
    loveMeaning: {
      upright:
        'Sự bình đẳng trong cho và nhận, tôn trọng ranh giới và thẳng thắn giải quyết hiểu lầm trên tinh thần xây dựng.',
      reversed:
        'Một bên đang gánh vác quá nhiều hoặc còn giữ tâm lý tính toán hơn thiệt, chưa chịu nhìn nhận phần trách nhiệm của mình.'
    },
    careerMeaning: {
      upright:
        'Rất thuận lợi cho giấy tờ pháp lý, ký kết hợp đồng, đánh giá công việc công minh và giải quyết tranh chấp bằng lý lẽ sáng suốt.',
      reversed:
        'Cần kiểm tra kỹ các điều khoản văn bản hoặc xem lại liệu kỳ vọng công việc có đang cân xứng với nỗ lực bỏ ra.'
    },
    financeMeaning: {
      upright:
        'Thu chi cân đối, xử lý dứt điểm nợ nần, thuế vụ hoặc nhận lại khoản xứng đáng với công sức.',
      reversed:
        'Tránh các giao dịch mập mờ và cân nhắc lại những khoản chi khiến ngân sách mất cân bằng.'
    },
    healingMeaning: {
      upright:
        'Thành thật thừa nhận cảm xúc thật của mình, không tô hồng cũng không bóp méo, chính là bước đầu của tự do nội tâm.',
      reversed:
        'Ngừng tự đóng vai quan tòa kết tội bản thân quá khắt khe vì những sai lầm cũ; công bằng cũng bao gồm lòng bao dung với chính mình.'
    },
    overviewMeaning: {
      upright:
        'Sự thật và sự cân bằng đang lên tiếng. Hãy quyết định bằng đầu óc tỉnh táo và trái tim ngay thẳng.',
      reversed:
        'Điều chỉnh lại sự mất cân xứng đang âm thầm diễn ra trong lịch trình hoặc các mối quan hệ.'
    },
    advice: {
      upright: 'Cân nhắc dữ kiện khách quan, sống thẳng thắn và chịu trách nhiệm cho phần lựa chọn của mình.',
      reversed: 'Nhìn lại vấn đề từ cả hai phía để tìm ra điểm cân bằng công tâm nhất.'
    }
  },
  {
    id: 12,
    roman: 'XII',
    nameEn: 'The Hanged Man',
    nameVi: 'Góc Nhìn Tĩnh Lặng',
    symbol: 'Người thanh niên treo ngược chân trên cành cây sống với vầng hào quang quanh đầu',
    element: 'Nước',
    astrology: 'Sao Hải Vương',
    keywords: ['Thay đổi góc nhìn', 'Tạm dừng có chủ đích', 'Buông bỏ kiểm soát', 'Thấu suốt mới'],
    keywordsReversed: ['Trì hoãn vô ích', 'Cố chấp bám víu', 'Hy sinh sai chỗ', 'Bế tắc tự tạo'],
    uprightMeaning:
      'Khoảng dừng của The Hanged Man không phải thất bại, mà là khoảnh khắc tự nguyện lật ngược thế giới để nhìn mọi chuyện bằng đôi mắt hoàn toàn mới. Đôi khi không làm gì vội vàng lại là hành động khôn ngoan nhất.',
    reversedMeaning:
      'Bạn đang mắc kẹt trong trạng thái chờ đợi thụ động hoặc tiếp tục hy sinh thời gian cho điều không còn mang lại ý nghĩa.',
    loveMeaning: {
      upright:
        'Hãy thử đặt mình vào vị trí của đối phương để hiểu điều chưa nói thành lời. Nếu đang phân vân, việc cho nhau thời gian lắng lại rất hữu ích.',
      reversed:
        'Sự nhượng bộ đơn phương kéo dài đang khiến bạn đánh mất tiếng nói của mình trong mối quan hệ.'
    },
    careerMeaning: {
      upright:
        'Dự án có thể tạm chững lại, tạo cơ hội quý giá để bạn đổi phương pháp tiếp cận sáng tạo hơn thay vì đâm đầu vào lối cũ.',
      reversed:
        'Trì hoãn quyết định quá lâu khiến cơ hội trôi qua. Nếu cách cũ đã hết hiệu quả, hãy chủ động đổi hướng ngay.'
    },
    financeMeaning: {
      upright:
        'Nên giữ nguyên vị thế tài chính hiện tại, quan sát thêm trước khi giải ngân hay mua sắm lớn.',
      reversed:
        'Tiền bạc có thể đang bị kẹt vào một khoản đầu tư hoặc thói quen chi tiêu thiếu linh hoạt cần sớm tháo gỡ.'
    },
    healingMeaning: {
      upright:
        'Chấp nhận rằng có những điều không thể ép chín sớm hơn tự nhiên. Sự buông thả nhẹ nhàng giúp tâm trí sáng bừng một góc nhìn mới.',
      reversed:
        'Thoát khỏi tâm thế nạn nhân hoặc sự chờ đợi ai đó đến giải cứu; chính bạn nắm chìa khóa tháo dây.'
    },
    overviewMeaning: {
      upright:
        'Một nhịp nghỉ chiến lược giúp bạn xoay chuyển nhận thức trước khi bước sang chu kỳ mới.',
      reversed:
        'Chấm dứt sự lửng lơ và đưa ra một quyết định rõ ràng cho bản thân.'
    },
    advice: {
      upright: 'Đừng vội cưỡng cầu kết quả; hãy lùi lại một bước và nhìn sự việc từ góc độ ngược lại.',
      reversed: 'Tháo bỏ những ràng buộc không còn phục vụ sự phát triển của bạn.'
    }
  },
  {
    id: 13,
    roman: 'XIII',
    nameEn: 'Death',
    nameVi: 'Chuyển Hóa Tái Sinh',
    symbol: 'Kỵ sĩ áo giáp đen, lá cờ hoa hồng trắng và vầng mặt trời mọc giữa hai ngọn tháp',
    element: 'Nước',
    astrology: 'Bọ Cạp',
    keywords: ['Khép lại chương cũ', 'Chuyển hóa sâu sắc', 'Buông bỏ dứt khoát', 'Bình minh mới'],
    keywordsReversed: ['Sợ sự thay đổi', 'Bám víu quá khứ', 'Chuyển hóa dang dở', 'Trì níu mệt mỏi'],
    uprightMeaning:
      'Trong Tarot, Death hiếm khi mang nghĩa đen u ám; đây là lá bài của quy luật thay lá để cây đón mùa xuân mới. Một giai đoạn, thói quen hay vai trò cũ đã hoàn thành sứ mệnh của nó, nhường chỗ cho phiên bản trưởng thành hơn của bạn bước ra ánh sáng.',
    reversedMeaning:
      'Sự đổi thay vẫn đang diễn ra, nhưng nỗi tiếc nuối hoặc e ngại bước vào điều chưa biết khiến bạn giữ chặt lấy những mảnh ghép đã hết hạn.',
    loveMeaning: {
      upright:
        'Mối quan hệ bước sang một tầng chuyển hóa sâu sắc — bỏ lại cách yêu cũ kỹ, hoặc khép lại một liên kết đã không còn phù hợp để cả hai được tự do chữa lành.',
      reversed:
        'Vương vấn một kỷ niệm cũ hoặc duy trì mối liên hệ nửa vời vì thói quen hơn là tình yêu thật sự.'
    },
    careerMeaning: {
      upright:
        'Thời điểm dứt khoát kết thúc một công việc, phương pháp hoặc vai trò đã lỗi thời để chuyển sang hướng phát triển mới mẻ hơn.',
      reversed:
        'Cảm giác cạn kiệt ở môi trường cũ nhưng vẫn chần chừ chưa dám nộp đơn hay thay đổi kỹ năng.'
    },
    financeMeaning: {
      upright:
        'Thanh lọc triệt để các khoản chi lãng phí, tái cấu trúc cách kiếm tiền hoặc đóng lại một hạng mục không hiệu quả.',
      reversed:
        'Tiếp tục đổ nguồn lực vào một kế hoạch thiếu sinh khí chỉ vì tiếc công sức ban đầu.'
    },
    healingMeaning: {
      upright:
        'Sự lột xác tâm hồn mạnh mẽ. Khi bạn dám nói lời tạm biệt với phiên bản cũ đầy sợ hãi, bình minh sau rặng núi lập tức ló rạng.',
      reversed:
        'Hãy biết ơn quá khứ vì đã đưa bạn đến đây, rồi nhẹ nhàng đặt nó xuống để đi tiếp.'
    },
    overviewMeaning: {
      upright:
        'Kết thúc tự nhiên để mở đường cho khởi đầu chân thật và nhẹ nhõm hơn.',
      reversed:
        'Điều gì đã sẵn sàng khép lại? Sự nhẹ lòng nằm ngay phía sau quyết định buông tay.'
    },
    advice: {
      upright: 'Can đảm khép lại cánh cửa đã cũ để không bỏ lỡ bình minh đang chờ phía trước.',
      reversed: 'Ngừng kéo dài điều đã cạn năng lượng; hãy cho phép quá trình chuyển hóa được hoàn tất.'
    }
  },
  {
    id: 14,
    roman: 'XIV',
    nameEn: 'Temperance',
    nameVi: 'Nghệ Thuật Điều Hòa',
    symbol: 'Thiên thần rót dòng nước sáng qua lại giữa hai chiếc cốc vàng bên hồ tĩnh lặng',
    element: 'Lửa',
    astrology: 'Nhân Mã',
    keywords: ['Cân bằng hài hòa', 'Kiên nhẫn chữa lành', 'Hòa quyện tinh tế', 'Điềm đạm trung dung'],
    keywordsReversed: ['Mất cân bằng', 'Nóng vội cực đoan', 'Lệch nhịp sống', 'Thiếu kiên nhẫn'],
    uprightMeaning:
      'Temperance là nhà giả kim của sự điềm tĩnh, biết pha trộn hai thái cực để tạo nên hợp chất hoàn hảo. Lá bài báo hiệu giai đoạn hồi phục dịu dàng, nơi mọi mảnh ghép tưởng chừng rời rạc dần tìm thấy nhịp hòa quyện tự nhiên.',
    reversedMeaning:
      'Nhịp sống của bạn đang nghiêng hẳn về một thái cực — làm việc quá sức, cảm xúc lên xuống thất thường hoặc mong muốn thấy kết quả ngay lập tức.',
    loveMeaning: {
      upright:
        'Tình cảm êm dịu, thấu hiểu, biết lắng nghe và dung hòa sự khác biệt. Rất thuận lợi cho việc làm lành hoặc xây dựng sự gắn bó bền bỉ.',
      reversed:
        'Thiếu kiên nhẫn với nhịp độ của nhau hoặc phản ứng thái quá trước chuyện nhỏ.'
    },
    careerMeaning: {
      upright:
        'Phối hợp nhóm nhịp nhàng, cân bằng tốt giữa công việc và đời sống riêng, giải quyết vấn đề bằng thái độ ôn hòa nhưng hiệu quả.',
      reversed:
        'Lịch làm việc chéo nhau hoặc ôm đồm quá tải khiến chất lượng và tinh thần đều giảm sút.'
    },
    financeMeaning: {
      upright:
        'Dòng tiền ổn định nhờ biết điều tiết hợp lý giữa chi tiêu hiện tại, tận hưởng và tiết kiệm tương lai.',
      reversed:
        'Chi tiêu thất thường theo tâm trạng — lúc quá tay, lúc lại lo âu thắt chặt cực đoan.'
    },
    healingMeaning: {
      upright:
        'Một trong những lá bài chữa lành sâu sắc nhất: cơ thể và tinh thần đang tự điều chỉnh về trạng thái cân bằng thông qua nước, giấc ngủ và sự bình tâm.',
      reversed:
        'Hãy chú ý các dấu hiệu mất ngủ, căng thẳng tích tụ và lập lại nếp sinh hoạt điều độ từng chút một.'
    },
    overviewMeaning: {
      upright:
        'Mọi việc đang dần lắng xuống đúng vị trí nhờ sự kiên nhẫn và thái độ sống hài hòa.',
      reversed:
        'Chậm lại và điều chỉnh liều lượng trong mọi hoạt động để tìm lại sự êm ả.'
    },
    advice: {
      upright: 'Giữ nhịp điệu vừa vặn, tránh mọi cực đoan và tin vào sức mạnh của thời gian.',
      reversed: 'Tìm điểm giữa cân bằng giữa trách nhiệm bên ngoài và nhu cầu nghỉ ngơi bên trong.'
    }
  },
  {
    id: 15,
    roman: 'XV',
    nameEn: 'The Devil',
    nameVi: 'Ảo Ảnh Ràng Buộc',
    symbol: 'Sợi dây xích lỏng quanh cổ hai nhân vật trước bệ đá tối',
    element: 'Đất',
    astrology: 'Ma Kết',
    keywords: ['Nhận diện cám dỗ', 'Ràng buộc vô thức', 'Ham muốn bản năng', 'Tự giải phóng'],
    keywordsReversed: ['Tháo gỡ xiềng xích', 'Thức tỉnh ranh giới', 'Vượt qua nỗi sợ', 'Đòi lại tự do'],
    uprightMeaning:
      'Hãy nhìn kỹ bức tranh của The Devil: sợi xích thực ra rất lỏng, đủ để tự tháo ra bất cứ lúc nào. Lá bài chiếu sáng những thói quen phụ thuộc, nỗi sợ thiếu thốn hoặc ham muốn ngắn hạn mà ta vô tình trao quyền kiểm soát cho chúng.',
    reversedMeaning:
      'Ánh sáng nhận thức đang xuất hiện! Bạn bắt đầu nhìn thấu bản chất của một ràng buộc độc hại hoặc thói quen cũ và sẵn sàng bước ra khỏi vòng lặp đó.',
    loveMeaning: {
      upright:
        'Sức hút mãnh liệt nhưng dễ đi kèm sự phụ thuộc cảm xúc, ghen tuông hoặc bám víu vì sợ cô đơn. Hãy phân biệt giữa đam mê sâu và sự kiểm soát.',
      reversed:
        'Bước ngoặt tỉnh táo giúp bạn tháo bỏ những tổn thương lệ thuộc hoặc đặt lại ranh giới tôn trọng trong tình yêu.'
    },
    careerMeaning: {
      upright:
        'Cẩn trọng trước việc kiệt sức vì chạy theo danh vọng, tiền bạc hoặc mắc kẹt trong môi trường độc hại chỉ vì cảm giác an toàn giả tạo.',
      reversed:
        'Bạn tìm lại quyền chủ động nghề nghiệp, ngừng làm những việc bán rẻ sức khỏe tinh thần.'
    },
    financeMeaning: {
      upright:
        'Cảnh báo chi tiêu theo cám dỗ, nợ tiêu dùng hoặc nỗi lo tiền bạc chi phối mọi quyết định sống.',
      reversed:
        'Bắt đầu cắt giảm được thói quen tài chính thiếu lành mạnh và lên lộ trình thoát khỏi áp lực nợ nần.'
    },
    healingMeaning: {
      upright:
        'Nhận diện "bóng tối" bên trong bằng sự trung thực không tự trách: ta thường bám vào thói quen cũ để xoa dịu một nỗi đau chưa được lắng nghe.',
      reversed:
        'Khoảnh khắc giải phóng nhẹ nhõm khi bạn nhận ra mình luôn có quyền bước ra khỏi câu chuyện khiến mình đau.'
    },
    overviewMeaning: {
      upright:
        'Lời mời gọi nhìn thẳng vào điều đang trói buộc tự do tinh thần của bạn — thấy rõ để tự tháo gỡ.',
      reversed:
        'Sức mạnh tự chủ đang trở lại, giúp bạn bứt khỏi thói quen hoặc hoàn cảnh tù túng.'
    },
    advice: {
      upright: 'Kiểm tra xem bạn đang tự nguyện lựa chọn hay đang hành động vì nỗi sợ và thói quen lệ thuộc.',
      reversed: 'Tiếp tục bước qua cánh cửa tự do bạn vừa nhận ra và bảo vệ ranh giới mới thật vững.'
    }
  },
  {
    id: 16,
    roman: 'XVI',
    nameEn: 'The Tower',
    nameVi: 'Tia Chớp Thức Tỉnh',
    symbol: 'Ngọn tháp đá trên đỉnh núi đón tia sáng xé mây làm rơi chiếc vương miện cũ',
    element: 'Lửa',
    astrology: 'Sao Hỏa',
    keywords: ['Sự thật vỡ òa', 'Phá bỏ nền móng yếu', 'Thức tỉnh đột ngột', 'Giải tỏa bế tắc'],
    keywordsReversed: ['Chấn động nhẹ hơn', 'Trì hoãn điều tất yếu', 'Tái thiết nội tâm', 'Nhận ra sớm'],
    uprightMeaning:
      'The Tower xuất hiện khi một cấu trúc, niềm tin hay bức tường phòng thủ được xây trên nền tảng không còn chân thật cần được giải tỏa để bạn không tiếp tục sống chật chội trong ảo tưởng. Sau cơn sấm chớp, bầu trời luôn trong và dễ thở hơn.',
    reversedMeaning:
      'Sự thay đổi diễn ra âm thầm bên trong hoặc ở quy mô nhẹ nhàng hơn, như một hồi chuông cảnh báo kịp thời để bạn tự sửa chữa trước khi biến cố lớn xảy ra.',
    loveMeaning: {
      upright:
        'Một cuộc trò chuyện thẳng thắn đến tận cùng hoặc sự thật bất ngờ phá tan hiểu lầm lâu ngày. Dù hơi choáng váng ban đầu, điều này giúp mối quan hệ trở nên chân thật hơn.',
      reversed:
        'Cả hai đang cố giữ vẻ bình yên bề ngoài dù nền tảng bên trong có vết nứt cần sửa chữa. Thành thật sớm sẽ tránh đổ vỡ muộn.'
    },
    careerMeaning: {
      upright:
        'Thay đổi cơ cấu đột ngột hoặc bước ngoặt buộc bạn rời khỏi kế hoạch cũ. Nhìn sâu hơn, đây lại là cú hích giải phóng bạn khỏi nơi không còn phù hợp.',
      reversed:
        'Nhận ra lỗ hổng trong dự án kịp thời để tái cấu trúc trước khi gặp tổn thất lớn.'
    },
    financeMeaning: {
      upright:
        'Cảnh báo chuẩn bị quỹ dự phòng cho biến động bất ngờ và tránh đặt cược vào những mô hình thiếu nền tảng vững chắc.',
      reversed:
        'Cơ hội nhìn lại các khoản đầu tư rủi ro và rút lui có kiểm soát.'
    },
    healingMeaning: {
      upright:
        'Sự sụp đổ của cái tôi giả tạo hay một định kiến cũ kỹ về bản thân. Đừng sợ khoảng trống sau cơn mưa; đó là mặt đất sạch để xây lại ngôi nhà vững bền hơn.',
      reversed:
        'Đừng kìm nén cảm xúc muốn thay đổi nữa; hãy cho phép mình bộc lộ trung thực trong không gian an toàn.'
    },
    overviewMeaning: {
      upright:
        'Sự thật giải phóng bạn khỏi một ảo ảnh không còn bền vững; hãy đứng vững trên giá trị thật của chính mình.',
      reversed:
        'Những tín hiệu cảnh báo nhỏ đang giúp bạn chủ động tái thiết trước khi quá muộn.'
    },
    advice: {
      upright: 'Đừng cố giữ lại bức tường đang rạn nứt; hãy giữ lấy điều cốt lõi thật sự và bước ra khoảng trời quang.',
      reversed: 'Chủ động sửa chữa hoặc thay đổi ngay khi bạn vừa nhìn thấy dấu hiệu bất ổn.'
    }
  },
  {
    id: 17,
    roman: 'XVII',
    nameEn: 'The Star',
    nameVi: 'Ánh Sao Hy Vọng',
    symbol: 'Thiếu nữ dưới bầu trời tám ngôi sao, rót dòng nước tinh khiết xuống hồ và đất',
    element: 'Khí',
    astrology: 'Bảo Bình',
    keywords: ['Hy vọng trong trẻo', 'Chữa lành sâu xa', 'Cảm hứng thuần khiết', 'Niềm tin trở lại'],
    keywordsReversed: ['Mất niềm tin tạm thời', 'Thất vọng mệt mỏi', 'Quên ước mơ', 'Thiếu cảm hứng'],
    uprightMeaning:
      'Sau bão giông của The Tower, The Star bước ra dưới bầu trời đêm tĩnh lặng với ánh sáng dịu dàng nhưng không bao giờ tắt. Đây là lá bài của sự phục hồi thanh thản, lòng biết ơn, nguồn cảm hứng sáng tạo thuần khiết và niềm tin vào tương lai.',
    reversedMeaning:
      'Ngôi sao vẫn sáng trên bầu trời, chỉ là đôi mắt bạn đang mỏi mệt vì mây mù tạm thời nên chưa nhìn thấy. Hãy nghỉ ngơi và thắp lại một ngọn nến nhỏ thay vì ép mình tỏa sáng ngay.',
    loveMeaning: {
      upright:
        'Tình yêu nhẹ nhàng, chữa lành, đầy tin tưởng và hướng đến tương lai tốt đẹp. Một mối quan hệ mang lại cảm giác bình yên như trở về nhà.',
      reversed:
        'Sự hụt hẫng vì kỳ vọng quá cao hoặc vết thương cũ làm bạn ngần ngại tin vào hạnh phúc trọn vẹn.'
    },
    careerMeaning: {
      upright:
        'Nguồn cảm hứng trở lại mạnh mẽ, đặc biệt thuận lợi cho các dự án nhân văn, nghệ thuật, công nghệ sáng tạo và công việc mang lại giá trị cho cộng đồng.',
      reversed:
        'Cảm giác mất động lực tạm thời vì chưa thấy sự công nhận. Hãy kết nối lại với lý do ban đầu khiến bạn yêu công việc này.'
    },
    financeMeaning: {
      upright:
        'Tín hiệu phục hồi êm đềm, tâm lý nhẹ nhõm hơn với tiền bạc và hướng đi lâu dài sáng rõ.',
      reversed:
        'Lo âu quá mức về tương lai xa khiến bạn bỏ quên việc tận hưởng và quản lý tốt hiện tại.'
    },
    healingMeaning: {
      upright:
        'Sự hồi sinh nhẹ nhàng sau tổn thương. Bạn nhận ra mình vẫn còn nguyên khả năng yêu thương, hy vọng và mơ ước.',
      reversed:
        'Chăm sóc lại tinh thần bằng những điều giản dị khiến bạn mỉm cười; đừng đánh mất sự dịu dàng với chính mình.'
    },
    overviewMeaning: {
      upright:
        'Ánh sáng dẫn đường đầy bình an và hy vọng. Bạn đang đi đúng hướng dù từng bước đi rất khẽ.',
      reversed:
        'Đừng để một ngày mây phủ làm bạn quên mất cả bầu trời sao phía trên.'
    },
    advice: {
      upright: 'Giữ trái tim rộng mở, tiếp tục trao đi sự chân thành và tin rằng những điều lành đang hội tụ.',
      reversed: 'Tạm ngừng tự so sánh, chăm sóc giấc ngủ và nuôi lại một niềm vui nhỏ bé mỗi ngày.'
    }
  },
  {
    id: 18,
    roman: 'XVIII',
    nameEn: 'The Moon',
    nameVi: 'Vầng Trăng Tiềm Thức',
    symbol: 'Mặt trăng tròn và khuyết chiếu xuống mặt hồ, hai tòa tháp xa và con đường quanh co',
    element: 'Nước',
    astrology: 'Song Ngư',
    keywords: ['Thế giới tiềm thức', 'Mơ hồ cần soi tỏ', 'Nhạy cảm sâu sắc', 'Giấc mơ & ký hiệu'],
    keywordsReversed: ['Màn sương tan dần', 'Sự thật lộ diện', 'Vượt qua nỗi lo', 'Tỉnh táo trở lại'],
    uprightMeaning:
      'Ánh trăng không chiếu rọi gắt gao như mặt trời, mà làm nổi lên những bóng đổ của ký ức, nỗi lo vô thức và trí tưởng tượng phong phú. The Moon mời bạn bước chậm trên con đường chưa rõ hết hình hài, phân biệt giữa linh cảm tinh tế và nỗi sợ tự vẽ ra.',
    reversedMeaning:
      'Màn sương đang mỏng dần. Những điều từng khiến bạn mơ hồ hoặc bất an bắt đầu bộc lộ rõ ràng hơn, giúp bạn lấy lại sự vững tâm.',
    loveMeaning: {
      upright:
        'Cảm xúc sâu thẳm nhưng dễ nảy sinh suy diễn nếu thiếu chia sẻ trực tiếp. Đừng vội kết luận khi tâm trạng đang nhạy cảm quá mức.',
      reversed:
        'Hiểu lầm được hóa giải hoặc những điều mập mờ dần sáng tỏ, giúp bạn biết mình nên đặt niềm tin ở đâu.'
    },
    careerMeaning: {
      upright:
        'Rất tốt cho sáng tác, tâm lý học, nghệ thuật và khám phá ý tưởng phi tuyến tính; nhưng trong kinh doanh thực tế cần kiểm chứng kỹ dữ liệu.',
      reversed:
        'Thông tin nhiễu loạn giảm bớt, lộ trình dự án trở nên minh bạch và rõ ràng hơn.'
    },
    financeMeaning: {
      upright:
        'Chưa phải lúc mạo hiểm vào những khoản chưa hiểu rõ toàn bộ cấu trúc; hãy giữ sự thận trọng trước lời hứa mập mờ.',
      reversed:
        'Phát hiện ra điểm thiếu minh bạch hoặc sai sót sổ sách kịp thời để điều chỉnh.'
    },
    healingMeaning: {
      upright:
        'Chú ý đến giấc mơ, cảm xúc bất chợt và những nỗi sợ sâu thẳm đang muốn được thấu hiểu thay vì bị gạt đi.',
      reversed:
        'Bạn đang bước ra khỏi giai đoạn lo âu mơ hồ, nhìn mọi chuyện bằng đôi mắt thực tế và bình tĩnh hơn.'
    },
    overviewMeaning: {
      upright:
        'Đi chậm lại dưới ánh trăng, chấp nhận rằng không phải điều gì cũng có thể hiểu hết ngay đêm nay.',
      reversed:
        'Bóng tối lùi bước trước sự rõ ràng và tỉnh táo đang trở về.'
    },
    advice: {
      upright: 'Kiểm chứng suy nghĩ của mình với thực tế trước khi tin vào những kịch bản đáng lo trong đầu.',
      reversed: 'Đón nhận sự thật vừa lộ diện với tâm thế bình tĩnh và sáng suốt.'
    }
  },
  {
    id: 19,
    roman: 'XIX',
    nameEn: 'The Sun',
    nameVi: 'Mặt Trời Rạng Rỡ',
    symbol: 'Vầng thái dương tỏa tia ấm, bức tường hoa hướng dương và đứa trẻ trên lưng ngựa trắng',
    element: 'Lửa',
    astrology: 'Mặt Trời',
    keywords: ['Niềm vui thuần khiết', 'Thành công sáng tỏ', 'Sinh lực dồi dào', 'Chân thật ấm áp'],
    keywordsReversed: ['Ánh sáng bị che khuất', 'Kỳ vọng quá khắt khe', 'Niềm vui chậm đến', 'Mệt mỏi vì phô diễn'],
    uprightMeaning:
      'The Sun là nguồn năng lượng ấm áp, minh bạch và rạng rỡ nhất trong bộ Ẩn Chính. Mọi màn sương của The Moon đều tan biến; bạn được mời gọi bước ra ánh sáng, sống chân thật với niềm vui giản đơn và đón nhận thành quả xứng đáng.',
    reversedMeaning:
      'Niềm vui và thành công vẫn hiện hữu, nhưng có thể đang bị làm mờ bởi sự tự ti, cái tôi quá lớn hoặc thói quen quên ăn mừng những bước tiến nhỏ.',
    loveMeaning: {
      upright:
        'Tình yêu rạng rỡ, cởi mở, ấm áp và tràn đầy tiếng cười. Mọi nghi ngờ tan biến nhường chỗ cho sự tin cậy và chia sẻ hồn nhiên.',
      reversed:
        'Cần bớt so sánh mối quan hệ của mình với hình mẫu hoàn hảo bên ngoài để trân trọng sự ấm áp thật đang có.'
    },
    careerMeaning: {
      upright:
        'Thành tựu được ghi nhận, dự án tỏa sáng, học tập hanh thông và tinh thần làm việc đầy hứng khởi.',
      reversed:
        'Thành công đến chậm hơn dự kiến một chút, hoặc bạn đang kiệt sức vì cố chứng minh bản thân liên tục.'
    },
    financeMeaning: {
      upright:
        'Tài chính khởi sắc rõ nét, minh bạch và dồi dào sinh khí để chia sẻ niềm vui cùng gia đình.',
      reversed:
        'Tránh chi tiêu để lấy hào nhoáng bên ngoài; niềm vui bền vững đến từ sự an tâm thực chất.'
    },
    healingMeaning: {
      upright:
        'Sinh lực thể chất và tinh thần phục hồi mạnh mẽ. Ánh nắng sớm, vận động nhẹ và tiếng cười bên người thương sẽ tiếp thêm nguồn sống.',
      reversed:
        'Hãy cho phép mình được vui một cách không điều kiện, không cần chờ đến khi mọi thứ hoàn hảo mới mỉm cười.'
    },
    overviewMeaning: {
      upright:
        'Giai đoạn sáng rõ, ấm áp và tràn đầy năng lượng tích cực nâng đỡ từng bước đi.',
      reversed:
        'Gạt nhẹ đám mây hoài nghi để nhận ra mặt trời vẫn đang sưởi ấm cuộc sống của bạn.'
    },
    advice: {
      upright: 'Tỏa sáng bằng sự chân thành và đừng ngần ngại chia sẻ niềm vui với thế giới xung quanh.',
      reversed: 'Tìm lại niềm vui hồn nhiên trong những điều nhỏ bé hôm nay.'
    }
  },
  {
    id: 20,
    roman: 'XX',
    nameEn: 'Judgement',
    nameVi: 'Tiếng Gọi Thức Tỉnh',
    symbol: 'Thiên thần thổi kèn trên mây, những con người đứng dậy đón ánh sáng tái sinh',
    element: 'Lửa',
    astrology: 'Sao Diêm Vương',
    keywords: ['Thức tỉnh sứ mệnh', 'Tha thứ quá khứ', 'Bước ngoặt nâng tầm', 'Tổng kết sâu sắc'],
    keywordsReversed: ['Tự phán xét nặng nề', 'Bỏ qua tiếng gọi', 'Chần chừ đổi mới', 'Sợ bị đánh giá'],
    uprightMeaning:
      'Judgement là khoảnh khắc tiếng kèn nội tâm vang lên, gọi bạn đứng dậy khỏi những giới hạn cũ để bước vào phiên bản chín muồi nhất của cuộc đời mình. Đó cũng là lá bài của sự tha thứ — tha thứ cho người khác và giải thoát cho chính mình.',
    reversedMeaning:
      'Bạn có thể đang tự chỉ trích bản thân quá nặng vì sai lầm xưa, hoặc nghe thấy tiếng gọi thay đổi nhưng vẫn do dự chưa dám trả lời.',
    loveMeaning: {
      upright:
        'Cơ hội làm mới hoàn toàn mối quan hệ bằng sự thấu hiểu và tha thứ thật lòng, hoặc một quyết định nâng tầm gắn kết.',
      reversed:
        'Nhắc lại lỗi lầm cũ trong những lần tranh luận khiến cả hai không thể bước tiếp nhẹ nhàng.'
    },
    careerMeaning: {
      upright:
        'Tìm thấy công việc mang ý nghĩa sâu sắc ("calling"), được đánh giá xứng đáng sau quá trình rèn luyện bền bỉ.',
      reversed:
        'Nỗi sợ bị đánh giá khiến bạn ngần ngại bước lên vị trí lớn hơn hoặc trì hoãn thay đổi cần thiết.'
    },
    financeMeaning: {
      upright:
        'Tổng kết lại chiến lược tài chính dài hạn và đưa ra quyết định sáng suốt dựa trên bài học kinh nghiệm thực tế.',
      reversed:
        'Tự dằn vặt vì một quyết định tiền bạc trong quá khứ không giúp thay đổi hiện tại; hãy rút kinh nghiệm rồi đi tiếp.'
    },
    healingMeaning: {
      upright:
        'Sự buông tha sâu sắc: chấp nhận toàn bộ hành trình đã qua như chất liệu giúp bạn trưởng thành như hôm nay.',
      reversed:
        'Tắt bớt giọng nói phán xét khắt khe bên trong đầu; bạn xứng đáng với sự bao dung.'
    },
    overviewMeaning: {
      upright:
        'Thời điểm tổng kết đẹp đẽ và bước sang một tầm nhận thức cao hơn, thanh thản hơn.',
      reversed:
        'Nghe theo tiếng gọi chân thật của bản thân thay vì sống theo ánh nhìn xét nét của người ngoài.'
    },
    advice: {
      upright: 'Đáp lại tiếng gọi nâng tầm của cuộc sống bằng sự tha thứ và lòng biết ơn.',
      reversed: 'Tha thứ cho phiên bản chưa hoàn hảo của chính mình ngày hôm qua.'
    }
  },
  {
    id: 21,
    roman: 'XXI',
    nameEn: 'The World',
    nameVi: 'Vòng Tròn Viên Mãn',
    symbol: 'Vòng nguyệt quế khép kín, người vũ công tự do giữa bốn biểu tượng nguyên tố',
    element: 'Đất',
    astrology: 'Sao Thổ',
    keywords: ['Hoàn thành trọn vẹn', 'Hòa nhập thế giới', 'Thành tựu chín muồi', 'Sẵn sàng chu kỳ mới'],
    keywordsReversed: ['Mảnh ghép còn thiếu', 'Chưa khép lại trọn vẹn', 'Trì hoãn bước cuối', 'Tìm kiếm ý nghĩa'],
    uprightMeaning:
      'Lá bài cuối cùng của bộ Ẩn Chính đánh dấu sự hoàn tất trọn vẹn của một hành trình lớn. Bạn không còn là Kẻ Khờ đứng bên rìa vách đá nữa, mà đã gom đủ trải nghiệm, bài học và sự hòa hợp để đứng vững giữa thế giới rộng mở.',
    reversedMeaning:
      'Hành trình đã đi đến gần đích nhưng còn một chi tiết nhỏ chưa được khép lại dứt điểm, hoặc bạn chưa cho phép mình dừng lại công nhận thành quả đã đạt được.',
    loveMeaning: {
      upright:
        'Cảm giác trọn vẹn, an toàn và đồng hành hài hòa trong tình yêu. Mối quan hệ mang lại sự tự do để cả hai cùng lớn lên.',
      reversed:
        'Còn một cuộc trò chuyện chưa nói hết hoặc một kỳ vọng cần được hoàn tất để lòng thực sự nhẹ nhõm.'
    },
    careerMeaning: {
      upright:
        'Hoàn thành xuất sắc dự án lớn, tốt nghiệp, mở rộng hợp tác quốc tế hoặc gặt hái thành quả từ nỗ lực nhiều năm.',
      reversed:
        'Đừng bỏ dở ở chặng 90%; hãy kiên nhẫn hoàn tất phần việc cuối cùng để khép lại danh dự.'
    },
    financeMeaning: {
      upright:
        'Đạt được cột mốc tài chính đặt ra, cảm giác đủ đầy và chủ động nguồn lực cho những chân trời mới.',
      reversed:
        'Còn một khoản tồn đọng nhỏ cần xử lý gọn gàng trước khi chuyển sang kế hoạch đầu tư tiếp theo.'
    },
    healingMeaning: {
      upright:
        'Cảm nhận sự kết nối ấm áp giữa bản thân và vũ trụ. Mọi mảnh ghép trải nghiệm — cả vui lẫn buồn — đều có vị trí xứng đáng.',
      reversed:
        'Ghi nhận chặng đường dài bạn đã đi qua thay vì vội vàng lao ngay vào cuộc đua mới.'
    },
    overviewMeaning: {
      upright:
        'Một vòng tròn đẹp đẽ đang khép lại trong sự viên mãn, mở ra tầng cao mới cho chặng tiếp theo.',
      reversed:
        'Hoàn tất nốt những điều còn dang dở để bước sang chương mới với đôi tay hoàn toàn thảnh thơi.'
    },
    advice: {
      upright: 'Ăn mừng chặng đường đã hoàn thành và tự tin mở cánh cửa ra thế giới rộng lớn hơn.',
      reversed: 'Kiên nhẫn đóng trọn vẹn nút thắt cuối cùng trước khi bắt đầu hành trình mới.'
    }
  }
];
