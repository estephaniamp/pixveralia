import test from 'node:test';import assert from 'node:assert/strict';import {canApprove,progress,report} from '../utils/review.js';
const review={name:'Demo',status:'En revisión',brief:'Demo',reference:{},artwork:{},checks:[{name:'Texto',result:'pass'}],findings:[]};
test('approval requires completed checks',()=>{assert.equal(canApprove(review),true);assert.equal(canApprove({...review,checks:[{result:'pending'}]}),false);assert.equal(canApprove({...review,checks:[{result:'fail'}]}),false)});
test('open findings block approval',()=>assert.equal(canApprove({...review,findings:[{resolved:false}]}),false));
test('progress and report',()=>{assert.equal(progress(review),100);assert.match(report(review),/Texto: Cumple/)});
