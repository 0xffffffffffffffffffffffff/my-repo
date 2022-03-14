exports.emplaceuser = (id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt) => {
    var users = db.users(action.account, action.account);
    users.emplace(action.account, {
        id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt
    });
    console.log('user#', id, ' created');
}
exports.finduser = (id) => {
    var users = db.users(action.account, action.account);
    console.log(users.find(id))
}
//更新所有非空字段
exports.updateuser = (id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt) => {
    var users = db.users(action.account, action.account);
    var itr = users.find(id);
    if(uuid!="")itr.data.uuid = uuid;
    if(username!="")itr.data.username = username;
    if(useraccount!="")itr.data.useraccount=useraccount;
    if(userpassword!="")itr.data.userpassword=userpassword;
    if(departmentid!=-1)itr.data.departmentid=departmentid;
    if(usertype!="")itr.data.usertype=usertype;
    if(userstatus!="")itr.data.userstatus=userstatus;
    if(userconfidentiality!="")itr.data.userconfidentiality=userconfidentiality;
    if(publishlevel!=-1)itr.data.publishlevel=publishlevel;
    if(userorder!=-1)itr.data.userorder=userorder;
    if(userip!="")itr.data.userip=userip;
    if(userspace!=-1)itr.data.userspace=userspace;
    if(usertotalspace!=-1)itr.data.usertotalspace=usertotalspace;
    if(loginfailures!=-1)itr.data.loginfailures=loginfailures;
    if(uppasstime!="")itr.data.uppasstime=uppasstime;
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(roles!="")itr.data.roles=roles;
    if(salt!="")itr.data.salt=salt;
    itr.update(action.account);
    console.log('User#', id, ' updated');
}
//一般来说弃用，调用update()使得deletedat字段非空实现
exports.destoryuser = (id) => {
    var users = db.users(action.account,action.account);
    var itr = users.find(id);
    itr.remove();
    console.log('User#', id, ' removed');
}

exports.emplacedept = (id, fatherid,departlevel,departname,departdesc,departorder,orgid,cat,uat,dat,usersendfile,userviewfile,usersww,department) => {
    var depts = db.depts(action.account, action.account);
    depts.emplace(action.account, {
        id, fatherid,departlevel,departname,departdesc,departorder,orgid,cat,uat,dat,usersendfile,userviewfile,usersww,department
    });
    console.log('dept#', id, ' created');
}

exports.finddept = (id) => {
    var depts = db.depts(action.account, action.account);
    console.log(depts.find(id))
}

exports.updatedept = (id, fatherid,departlevel,departname,departdesc,departorder,orgid,cat,uat,dat,usersendfile,userviewfile,usersww,department) => {
    var depts = db.depts(action.account, action.account);
    var itr = depts.find(id);
    if(fatherid!=-1)itr.data.fatherid=fatherid;
    if(departlevel!=-1)itr.data.departlevel=departlevel;
    if(departname!="")itr.data.departname=departname;
    if(departdesc!="")itr.data.departdesc=departdesc;
    if(departorder!=-1)itr.data.departorder=departorder;
    if(orgid!="")itr.data.orgid=orgid;
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(usersendfile!="")itr.data.usersendfile=usersendfile;
    if(userviewfile!="")itr.data.userviewfile=userviewfile;
    if(usersww!="")itr.data.usersww=usersww;
    if(department!="")itr.data.department=department;
    itr.update(action.account);
    console.log('Dept#', id, ' updated');
}

exports.destorydept = (id) => {
    var depts = db.depts(action.account,action.account);
    var itr = depts.find(id);
    itr.remove();
    console.log('Dept#', id, ' removed');
}


exports.emplacefile = (id,cat,uat,dat,ipfshash,userid,filename,size,type,uploaddate,classification,version,sendrecords,publishrecords,filefrom,elements,count) => {
    var files = db.files(action.account, action.account);
    files.emplace(action.account, {
        id,cat,uat,dat,ipfshash,userid,filename,size,type,uploaddate,classification,version,sendrecords,publishrecords,filefrom,elements,count
    });
    console.log('file#', id, ' created');
    console.log(id,cat,uat,dat,ipfshash,userid,filename,size,type,uploaddate,classification,version,sendrecords,publishrecords,filefrom,elements,count);
    console.log(cat);
    console.log(cat.length);
}


exports.findfile = (id) => {
    var files = db.files(action.account, action.account);
    console.log(files.find(id))
}

exports.updatefile = (id,cat,uat,dat,ipfshash,userid,filename,size,type,uploaddate,classification,version,sendrecords,publishrecords,filefrom,elements,count) => {
    var files = db.files(action.account, action.account);
    var itr = files.find(id);
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(ipfshash!="")itr.data.ipfshash=ipfshash;
    if(userid!=-1)itr.data.userid=userid;
    if(filename!="")itr.data.filename=filename;
    if(size!="")itr.data.size=size;
    if(type!="")itr.data.type=type;
    if(uploaddate!="")itr.data.uploaddate=uploaddate;
    if(classification!="")itr.data.classification=classification;
    if(version!=-1)itr.data.version=version;
    if(sendrecords!="")itr.data.sendrecords=sendrecords;
    if(publishrecords!="")itr.data.publishrecords=publishrecords;
    if(filefrom!="")itr.data.filefrom=filefrom;
    if(elements!="")itr.data.elements=elements;
    if(count!=-1)itr.data.count=count;
    itr.update(action.account);
    console.log('File#', id, ' updated');
    
}

exports.destoryfile = (id) => {
    var files = db.files(action.account,action.account);
    var itr = files.find(id);
    itr.remove();
    console.log('File#', id, ' removed');
}


exports.emplaceper = (id,cat,uat,dat,namexx,permission,path,method,createby,updateby,roles) => {
    var permissions = db.permissions(action.account, action.account);

    permissions.emplace(action.account, {
        id,cat,uat,dat,namexx,permission,path,method,createby,updateby,roles
    });
    console.log('permission#', id, ' created');
}



exports.findper = (id) => {
    var permissions = db.permissions(action.account, action.account);
    console.log(permissions.find(id))
}

exports.updateper = (id,cat,uat,dat,namexx,permission,path,method,createby,updateby,roles) => {
    var permissions = db.permissions(action.account, action.account);
    var itr = permissions.find(id);
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(namexx!="")itr.data.namexx=namexx;
    if(permission!="")itr.data.permission=permission;
    if(path!="")itr.data.path=path;
    if(method!="")itr.data.method=method;
    if(createby!="")itr.data.createby=createby;
    if(updateby!="")itr.data.updateby=updateby;
    if(roles!="")itr.data.roles=roles;
    itr.update(action.account);
    console.log('permission#', id, ' updated');
}

exports.destoryper = (id) => {
    var permissions = db.permissions(action.account,action.account);
    var itr = permissions.find(id);
    itr.remove();
    console.log('permission#', id, ' removed');
}


exports.emplacepub = (id,fileid,userid,publishdate,pubdeptid,validtime,enddate,status,detail,approveresult,comments,approvehis,approver,subapprover,fileapproval,maxclass,cat,uat,dat) => {

    var pubs = db.pubs(action.account, action.account);



    pubs.emplace(action.account, {

        id,fileid,userid,publishdate,pubdeptid,validtime,enddate,status,detail,approveresult,comments,approvehis,approver,subapprover,fileapproval,maxclass,cat,uat,dat

    });

    console.log('publishrecord#', id, ' created');

}


exports.findpub = (id) => {

    var pubs = db.pubs(action.account, action.account);
    console.log(pubs.find(id))

}



exports.updatepub = (id,fileid,userid,publishdate,pubdeptid,validtime,enddate,status,detail,approveresult,comments,approvehis,approver,subapprover,fileapproval,maxclass,cat,uat,dat) => { 

    var pubs = db.pubs(action.account, action.account);
    var itr = pubs.find(id);
    if(fileid!=-1)itr.data.fileid=fileid;
    if(userid!=-1)itr.data.userid=userid;
    if(publishdate!="")itr.data.publishdate=publishdate;
    if(pubdeptid!="")itr.data.pubdeptid=pubdeptid;
    if(validtime!="")itr.data.validtime=validtime;
    if(enddate!="")itr.data.enddate=enddate;
    if(status!="")itr.data.status=status;
    if(detail!="")itr.data.detail=detail;
    if(approveresult!="")itr.data.approveresult=approveresult;
    if(comments!="")itr.data.comments=comments;
    if(approvehis!="")itr.data.approvehis=approvehis;
    if(approver!="")itr.data.approver=approver;
    if(subapprover!="")itr.data.subapprover=subapprover;
    if(fileapproval!="")itr.data.fileapproval=fileapproval;
    if(maxclass!="")itr.data.maxclass=maxclass;
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    itr.update(action.account);
    console.log('publishrecord#', id, ' updated');

}


exports.destorypub = (id) => {

    var pubs = db.pubs(action.account,action.account);

    var itr = pubs.find(id);

    itr.remove();

    console.log('publishrecord#', id, ' removed');

}


exports.emplacesend = (id,fileid,userid,senddate,validtime,enddate,receiver,status,detail,approvehis,comments,approver,subapprover,fileapproval,maxclass,cat,uat,dat,senddeptid) => {

    var sends = db.sends(action.account, action.account);
    sends.emplace(action.account, {

        id,fileid,userid,senddate,validtime,enddate,receiver,status,detail,approvehis,comments,approver,subapprover,fileapproval,maxclass,cat,uat,dat,senddeptid

    });
    console.log('send#', id, ' created');

}

exports.findsend = (id) => {
    var sends = db.sends(action.account, action.account);
    console.log(sends.find(id))

}

exports.updatesend = (id,fileid,userid,senddate,validtime,enddate,receiver,status,detail,approvehis,comments,approver,subapprover,fileapproval,maxclass,cat,uat,dat,senddeptid) => { 

    var sends = db.sends(action.account, action.account);
    var itr = sends.find(id);
    if(fileid!=-1)itr.data.fileid=fileid;
    if(userid!=-1)itr.data.userid=userid;
    if(senddate!="")itr.data.senddate=senddate;
    if(validtime!="")itr.data.validtime=validtime;
    if(enddate!="")itr.data.enddate=enddate;
    if(receiver!="")itr.data.receiver=receiver; 
    if(status!="")itr.data.status=status;
    if(detail!="")itr.data.detail=detail;
    if(comments!="")itr.data.comments=comments;
    if(approvehis!="")itr.data.approvehis=approvehis;
    if(approver!="")itr.data.approver=approver;
    if(subapprover!="")itr.data.subapprover=subapprover;
    if(fileapproval!="")itr.data.fileapproval=fileapproval;
    if(maxclass!="")itr.data.maxclass=maxclass;
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(senddeptid!=-1)itr.data.senddeptid=senddeptid;
    itr.update(action.account);
    console.log('send#', id, ' updated');
}

exports.destorysend = (id) => {

    var sends = db.sends(action.account,action.account);
    var itr = sends.find(id);
    itr.remove();
    console.log('send#', id, ' removed');

}


exports.emplacewelog = (id,useraccount,username,loginip,acttime,act,description,result,cat,uat,dat) => {
    var welogs = db.welogs(action.account, action.account);
    welogs.emplace(action.account, {
        id,useraccount,username,loginip,acttime,act,description,result,cat,uat,dat
    });
    console.log('welog#', id, ' created');

}

exports.emplaceconf = (id,pwdlen,pwdnum,pwdvp,validityst,usersf,defaultcu,userrf,filemvp,usermc,filemc,sendal,publishal) => {
    var configs = db.configs(action.account, action.account);
    configs.emplace(action.account, {

        id,pwdlen,pwdnum,pwdvp,validityst,usersf,defaultcu,userrf,filemvp,usermc,filemc,sendal,publishal

    });
    console.log('config#', id, ' created');

}

exports.findconfig = (id) => {
    var configs = db.configs(id,pwdlen,pwdnum,pwdvp,validityst,usersf,defaultcu,userrf,filemvp,usermc,filemc,sendal,publishal);
    console.log(configs.find(id))
}

exports.updateconfig = (id,pwdlen,pwdnum,pwdvp,validityst,usersf,defaultcu,userrf,filemvp,usermc,filemc,sendal,publishal) => { 
    var configs = db.configs(action.account, action.account);
    var itr = configs.find(id);
    if(pwdlen!=-1)itr.data.pwdlen=pwdlen;
    if(pwdnum!=-1)itr.data.pwdnum=pwdnum;
    if(pwdvp!=-1)itr.data.pwdvp=pwdvp;
    if(validityst!="")itr.data.validityst=validityst;
    if(usersf!="")itr.data.usersf=usersf;
    if(defaultcu!="")itr.data.defaultcu=defaultcu;
    if(userrf!="")itr.data.userrf=userrf; 
    if(filemvp!=-1)itr.data.filemvp=filemvp;
    if(usermc!="")itr.data.usermc=usermc;
    if(filemc!="")itr.data.filemc=filemc;
    if(sendal!=-1)itr.data.sendal=sendal;
    if(publishal!=-1)itr.data.publishal=publishal;
    itr.update(action.account);
    console.log('config#', id, ' updated');
}


exports.emplacerole = (id,cat,uat,dat,name,info,creatby,updateby,permissions,users) => {
    var roles = db.roles(action.account, action.account);
    roles.emplace(action.account, {

        id,cat,uat,dat,name,info,creatby,updateby,permissions,users

    });
    console.log('role#', id, ' created');


}

exports.findrole = (id) => {
    var roles = db.roles(id,cat,uat,dat,name,info,creatby,updateby,permissions,users);
    console.log(roles.find(id))
}


exports.updaterole = (id,cat,uat,dat,name,info,creatby,updateby,permissions,users) => { 
    var roles = db.roles(action.account, action.account);
    var itr = roles.find(id);
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(name!="")itr.data.name=name; 
    if(info!="")itr.data.info=info;
    if(creatby!="")itr.data.creatby=creatby;
    if(updateby!="")itr.data.updateby=updateby;
    if(permissions!="")itr.data.permissions=permissions;
    if(users!="")itr.data.users=users;
    itr.update(action.account);
    console.log('role#', id, ' updated');
}
