import { SUBJECTS } from "./data/syllabus.js";
import { QUESTIONS } from "./data/questions.js";
import { QuestionBankModel } from "./models/QuestionBankModel.js";
import { HistoryModel } from "./models/HistoryModel.js";
import { AppViewModel } from "./viewmodels/AppViewModel.js";
import { AppView } from "./views/AppView.js";

const bank = new QuestionBankModel(SUBJECTS, QUESTIONS);
const history = new HistoryModel();
const viewModel = new AppViewModel(bank, history);

new AppView(document.getElementById("app"), viewModel).start();
